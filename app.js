const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#primary-nav');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const expanded = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!expanded));
    navigation.classList.toggle('open', !expanded);
  });
  navigation.addEventListener('click', (event) => {
    if (event.target.closest('a') && window.innerWidth <= 680) {
      menuButton.setAttribute('aria-expanded', 'false');
      navigation.classList.remove('open');
    }
  });
}

async function loadSandboxCredentials(country = 'Kenya') {
  const response = await fetch(`/api/sandbox-credentials?country=${encodeURIComponent(country)}`, { cache: 'no-store' });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || 'Could not load Sandbox credentials.');
  if (!data.consumer_key || !data.consumer_secret) throw new Error('Sandbox credentials were not available for this country.');
  return data;
}

document.addEventListener('click', async (event) => {
  const button = event.target.closest('.copy-code');
  if (!button) return;
  const code = button.closest('.api3-code')?.querySelector('pre code')?.textContent;
  if (!code) return;
  try {
    await navigator.clipboard.writeText(code);
    button.textContent = 'Copied';
    window.setTimeout(() => { button.textContent = 'Copy'; }, 1400);
  } catch {
    button.textContent = 'Select code to copy';
  }
});

document.addEventListener('click', async (event) => {
  const toggle = event.target.closest('.sandbox-credentials-toggle');
  if (!toggle) return;
  const panel = document.getElementById(toggle.getAttribute('aria-controls'));
  if (!panel) return;

  const output = panel.querySelector('[data-credentials-output]');
  const status = panel.querySelector('.sandbox-credentials-status');
  const opening = panel.hidden;
  panel.hidden = !opening;
  const requestId = Number(panel.dataset.requestId || '0') + 1;
  panel.dataset.requestId = String(requestId);
  document.querySelectorAll(`.sandbox-credentials-toggle[aria-controls="${panel.id}"]`).forEach((control) => {
    control.setAttribute('aria-expanded', String(opening));
    if (control.dataset.hideLabel) control.textContent = opening ? control.dataset.hideLabel : 'Show';
    else control.textContent = opening ? 'Hide sandbox credentials' : 'Show sandbox credentials';
  });

  if (!opening) {
    if (output) output.textContent = '';
    if (status) {
      status.hidden = false;
      status.textContent = 'Official Pesapal Sandbox demo credentials.';
    }
    return;
  }

  if (output) output.textContent = '';
  if (status) {
    status.hidden = false;
    status.textContent = 'Loading Pesapal Sandbox demo credentials…';
  }
  try {
    const response = await fetch('/api/sandbox-credentials?all=1', { cache: 'no-store' });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Could not load the sandbox credentials.');
    if (panel.hidden || panel.dataset.requestId !== String(requestId)) return;
    if (output) output.textContent = data.credentials;
    if (status) status.hidden = true;
  } catch (error) {
    if (panel.hidden || panel.dataset.requestId !== String(requestId)) return;
    if (status) status.textContent = error.message;
  }
});

const authTokenForm = document.querySelector('#auth-token-form');
const authLoadSandboxButton = document.querySelector('#auth-load-sandbox');
if (authTokenForm && authLoadSandboxButton) {
  const environmentField = document.querySelector('#auth-token-environment');
  const countryField = document.querySelector('#auth-sandbox-country');
  const countryWrap = document.querySelector('#auth-sandbox-country-wrap');
  const modeNote = document.querySelector('#auth-token-mode-note');
  const keyField = authTokenForm.elements.consumer_key;
  const secretField = authTokenForm.elements.consumer_secret;
  const submitButton = authTokenForm.querySelector('.auth-token-submit');
  const status = document.querySelector('#auth-token-status');
  const resultPanel = document.querySelector('#auth-token-result');
  const tokenOutput = resultPanel?.querySelector('[data-token-output]');
  const expiryOutput = resultPanel?.querySelector('[data-token-expiry]');
  let tokenValue = '';

  const updateAuthEnvironment = () => {
    const isSandbox = environmentField.value === 'sandbox';
    countryWrap.hidden = !isSandbox;
    authLoadSandboxButton.hidden = !isSandbox;
    keyField.value = '';
    secretField.value = '';
    keyField.disabled = isSandbox;
    secretField.disabled = isSandbox;
    submitButton.disabled = isSandbox;
    submitButton.textContent = `Request ${isSandbox ? 'Sandbox' : 'Live'} bearer token`;
    modeNote.textContent = isSandbox
      ? 'Load the public demo credentials for your country, then request a Sandbox token.'
      : 'Enter the consumer key and secret from your Live merchant account. These credentials are sent to Pesapal’s Live endpoint.';
    status.textContent = isSandbox
      ? 'Load the official Sandbox credentials to begin.'
      : 'Enter your Live merchant credentials to request a token.';
    if (resultPanel) resultPanel.hidden = true;
    tokenValue = '';
    if (tokenOutput) tokenOutput.textContent = '';
    if (expiryOutput) expiryOutput.textContent = '';
  };

  environmentField.addEventListener('change', updateAuthEnvironment);
  updateAuthEnvironment();

  authLoadSandboxButton.addEventListener('click', async () => {
    if (environmentField.value !== 'sandbox') return;
    authLoadSandboxButton.disabled = true;
    keyField.value = '';
    secretField.value = '';
    keyField.disabled = true;
    secretField.disabled = true;
    submitButton.disabled = true;
    if (resultPanel) resultPanel.hidden = true;
    tokenValue = '';
    if (tokenOutput) tokenOutput.textContent = '';
    if (expiryOutput) expiryOutput.textContent = '';
    status.textContent = `Loading ${countryField?.value || 'Kenya'} Sandbox credentials…`;

    try {
      const data = await loadSandboxCredentials(countryField?.value || 'Kenya');
      keyField.value = data.consumer_key;
      secretField.value = data.consumer_secret;
      keyField.disabled = false;
      secretField.disabled = false;
      submitButton.disabled = false;
      status.textContent = `${data.country} Sandbox credentials loaded. Request a token when ready.`;
    } catch (error) {
      status.textContent = error.message;
    } finally {
      authLoadSandboxButton.disabled = false;
    }
  });

  authTokenForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const environment = environmentField.value;
    const isSandbox = environment === 'sandbox';
    submitButton.disabled = true;
    authLoadSandboxButton.disabled = true;
    if (resultPanel) resultPanel.hidden = true;
    tokenValue = '';
    if (tokenOutput) tokenOutput.textContent = '';
    if (expiryOutput) expiryOutput.textContent = '';
    status.textContent = `Requesting a ${isSandbox ? 'Sandbox' : 'Live'} bearer token from Pesapal…`;
    const credentials = { environment, consumer_key: keyField.value, consumer_secret: secretField.value };
    const authStorageKey = `pesapal${isSandbox ? 'Sandbox' : 'Live'}Auth`;
    try { sessionStorage.removeItem(authStorageKey); } catch { /* Ignore unavailable session storage. */ }
    if (isSandbox) try { sessionStorage.removeItem('pesapalSandboxAuth'); } catch { /* Ignore unavailable session storage. */ }

    try {
      const response = await fetch('/api/request-token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        cache: 'no-store',
        body: JSON.stringify(credentials),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || `Pesapal could not issue a ${isSandbox ? 'Sandbox' : 'Live'} token.`);
      tokenValue = data.token;
      const providerExpiry = data.expiryDate ? Date.parse(data.expiryDate) : NaN;
      const expiresAt = Number.isFinite(providerExpiry) ? providerExpiry : Date.now() + 5 * 60 * 1000;
      try { sessionStorage.setItem(authStorageKey, JSON.stringify({ token: tokenValue, expiresAt, environment })); } catch { /* The token remains available on this page even if session storage is blocked. */ }
      try { sessionStorage.setItem('pesapalLastEnvironment', environment); } catch { /* The token remains available on this page even if session storage is blocked. */ }
      if (isSandbox) try { sessionStorage.setItem('pesapalSandboxAuth', JSON.stringify({ token: tokenValue, expiresAt, environment })); } catch { /* Keep compatibility with already-open Sandbox pages. */ }
      if (tokenOutput) tokenOutput.textContent = tokenValue;
      if (expiryOutput) expiryOutput.textContent = data.expiryDate ? `Expires ${data.expiryDate} (UTC)` : `Pesapal issued a ${isSandbox ? 'Sandbox' : 'Live'} token.`;
      if (resultPanel) resultPanel.hidden = false;
      status.textContent = `${isSandbox ? 'Sandbox' : 'Live'} bearer token received.`;
    } catch (error) {
      status.textContent = error.message;
    } finally {
      keyField.value = '';
      secretField.value = '';
      keyField.disabled = isSandbox;
      secretField.disabled = isSandbox;
      submitButton.disabled = isSandbox;
      authLoadSandboxButton.disabled = false;
    }
  });

  resultPanel?.querySelector('.auth-token-copy')?.addEventListener('click', async (event) => {
    const button = event.currentTarget;
    if (!tokenValue) return;
    try {
      await navigator.clipboard.writeText(tokenValue);
      button.textContent = 'Copied';
    } catch {
      button.textContent = 'Select token';
    }
    window.setTimeout(() => { button.textContent = 'Copy token'; }, 1500);
  });
}

document.addEventListener('click', (event) => {
  const choice = event.target.closest('.ipn-form-choice');
  if (!choice) return;
  const environment = choice.dataset.environment;
  if (!['sandbox', 'live'].includes(environment)) return;
  const environmentField = document.querySelector('#ipn-environment');
  if (environmentField) environmentField.value = environment;
  const countryField = document.querySelector('#ipn-sandbox-country-field');
  const loadCredentialsButton = document.querySelector('#ipn-load-sandbox');
  const consumerKey = document.querySelector('#ipn-registration-form')?.elements.consumer_key;
  const consumerSecret = document.querySelector('#ipn-registration-form')?.elements.consumer_secret;
  if (environment === 'live') {
    if (countryField) countryField.hidden = true;
    if (loadCredentialsButton) loadCredentialsButton.hidden = true;
    if (consumerKey) consumerKey.value = '';
    if (consumerSecret) consumerSecret.value = '';
  } else {
    if (countryField) countryField.hidden = false;
    if (loadCredentialsButton) loadCredentialsButton.hidden = false;
  }
  choice.parentElement.querySelectorAll('.ipn-form-choice').forEach((button) => {
    const selected = button === choice;
    button.classList.toggle('is-selected', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
});

const ipnLoadSandboxButton = document.querySelector('#ipn-load-sandbox');
if (ipnLoadSandboxButton) {
  const form = document.querySelector('#ipn-registration-form');
  const countryField = document.querySelector('#ipn-sandbox-country');
  const status = document.querySelector('#ipn-submit-status');
  ipnLoadSandboxButton.addEventListener('click', async () => {
    const country = countryField?.value || 'Kenya';
    ipnLoadSandboxButton.disabled = true;
    status.textContent = `Loading ${country} Sandbox credentials…`;
    try {
      const credentials = await loadSandboxCredentials(country);
      form.elements.consumer_key.value = credentials.consumer_key;
      form.elements.consumer_secret.value = credentials.consumer_secret;
      status.textContent = `${credentials.country} Sandbox credentials loaded. They will be cleared after registration.`;
    } catch (error) {
      status.textContent = error.message;
    } finally {
      ipnLoadSandboxButton.disabled = false;
    }
  });
}

document.addEventListener('submit', async (event) => {
  const form = event.target.closest('#ipn-registration-form');
  if (!form) return;
  event.preventDefault();
  if (!form.reportValidity()) return;

  const submit = form.querySelector('.ipn-submit-button');
  const status = form.querySelector('#ipn-submit-status');
  const resultBox = form.querySelector('#ipn-registration-result');
  const consumerKey = form.elements.consumer_key;
  const consumerSecret = form.elements.consumer_secret;
  const payload = Object.fromEntries(new FormData(form).entries());
  submit.disabled = true;
  submit.textContent = 'Registering…';
  status.textContent = 'Sending the request to Pesapal…';
  resultBox.hidden = true;
  resultBox.replaceChildren();

  try {
    const response = await fetch('/api/register-ipn', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      cache: 'no-store',
      body: JSON.stringify(payload),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Pesapal could not register this IPN URL.');

    const registration = data.result;
    if (!registration || registration.error || String(registration.status) !== '200') {
      const providerMessage = registration?.error?.message;
      throw new Error(typeof providerMessage === 'string' ? providerMessage : 'Pesapal did not confirm the IPN registration.');
    }

    const environmentName = payload.environment === 'live' ? 'Production / Live' : 'Sandbox / Demo';
    const message = document.createElement('p');
    message.textContent = `IPN URL registered in ${environmentName}. Use this IPN ID as notification_id in SubmitOrderRequest.`;
    const idLabel = document.createElement('strong');
    idLabel.textContent = 'IPN ID';
    const idValue = document.createElement('code');
    idValue.textContent = registration.ipn_id || 'Pesapal did not include an IPN ID in its response.';
    resultBox.append(message, idLabel, idValue);
    resultBox.hidden = false;
    if (typeof registration.ipn_id === 'string' && registration.ipn_id) {
      const notificationStorageKey = payload.environment === 'live' ? 'pesapalLiveNotificationId' : 'pesapalSandboxNotificationId';
      try { sessionStorage.setItem(notificationStorageKey, registration.ipn_id); } catch { /* The registration result remains visible on this page. */ }
      try { sessionStorage.setItem('pesapalLastEnvironment', payload.environment); } catch { /* The registration result remains visible on this page. */ }
    }
    status.textContent = payload.environment === 'sandbox'
      ? 'Registration completed. Credentials were cleared; the Sandbox notification ID is ready to use on the SubmitOrderRequest page in this tab.'
      : 'Registration completed. Credentials have been cleared from the form.';
  } catch (error) {
    status.textContent = `${error.message} Credentials have been cleared from the form.`;
  } finally {
    consumerKey.value = '';
    consumerSecret.value = '';
    submit.disabled = false;
    submit.innerHTML = 'Register IPN URL <span aria-hidden="true">&rarr;</span>';
  }
});

const submitOrderPlayground = document.querySelector('#submitorder-playground-form');
if (submitOrderPlayground) {
  const prepareButton = document.querySelector('#submitorder-prepare');
  const sendButton = submitOrderPlayground.querySelector('.submitorder-send');
  const status = document.querySelector('#submitorder-playground-status');
  const requestEditor = document.querySelector('#submitorder-json');
  const ipnWrap = document.querySelector('.submitorder-ipn-choice');
  const ipnSelect = document.querySelector('#submitorder-ipn-select');
  const resultPanel = document.querySelector('#submitorder-playground-result');
  const responseOutput = document.querySelector('#submitorder-response-json');
  const checkoutLink = document.querySelector('#submitorder-checkout-link');
  const sandboxCountry = document.querySelector('#submitorder-sandbox-country');
  const bearerTokenField = document.querySelector('#submitorder-bearer-token');
  const notificationIdField = document.querySelector('#submitorder-notification-id');
  let sandboxToken = '';

  const setStatus = (message, state = '') => {
    status.textContent = message;
    status.dataset.state = state;
  };

  try {
    const savedAuth = JSON.parse(sessionStorage.getItem('pesapalSandboxAuth') || 'null');
    if (savedAuth?.token && Number(savedAuth.expiresAt) > Date.now()) {
      bearerTokenField.value = savedAuth.token;
      sandboxToken = savedAuth.token;
    } else if (savedAuth) {
      sessionStorage.removeItem('pesapalSandboxAuth');
    }
    notificationIdField.value = sessionStorage.getItem('pesapalSandboxNotificationId') || '';
    if (sandboxToken && notificationIdField.value) {
      const order = JSON.parse(requestEditor.value);
      order.id = `DEMO-${Date.now()}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
      order.notification_id = notificationIdField.value;
      requestEditor.value = JSON.stringify(order, null, 2);
      sendButton.disabled = false;
      setStatus('Your saved Sandbox bearer token and registered IPN are ready. Review the order and send it here.', 'success');
    } else {
      setStatus('Authenticate and register a Sandbox IPN in this tab, or enter the token and notification ID here.');
    }
  } catch {
    setStatus('Enter a Sandbox bearer token and registered notification ID, or prepare them with the demo account.');
  }

  prepareButton.addEventListener('click', async () => {
    if (bearerTokenField.value.trim() && notificationIdField.value.trim()) {
      sandboxToken = bearerTokenField.value.trim();
      try {
        const order = JSON.parse(requestEditor.value);
        order.id = `DEMO-${Date.now()}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
        order.notification_id = notificationIdField.value.trim();
        requestEditor.value = JSON.stringify(order, null, 2);
        sendButton.disabled = false;
        resultPanel.hidden = true;
        checkoutLink.hidden = true;
        setStatus('Token and notification ID are ready. Review the order and send it here.', 'success');
      } catch {
        setStatus('The request body must be valid JSON.', 'error');
      }
      return;
    }
    prepareButton.disabled = true;
    sendButton.disabled = true;
    sandboxToken = '';
    ipnSelect.disabled = true;
    ipnSelect.replaceChildren(new Option('Loading registered Sandbox IPNs…', ''));
    ipnWrap.hidden = true;
    resultPanel.hidden = true;
    checkoutLink.hidden = true;
    setStatus(`Loading ${sandboxCountry?.value || 'Kenya'} Sandbox credentials…`);
    let credentials = { consumer_key: '', consumer_secret: '' };

    try {
      const credentialsData = await loadSandboxCredentials(sandboxCountry?.value || 'Kenya');
      credentials = { consumer_key: credentialsData.consumer_key, consumer_secret: credentialsData.consumer_secret };
      setStatus('Requesting a fresh Sandbox bearer token…');

      const tokenResponse = await fetch('/api/request-sandbox-token', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, cache: 'no-store',
        body: JSON.stringify(credentials),
      });
      const tokenData = await tokenResponse.json();
      if (!tokenResponse.ok) throw new Error(tokenData.error || 'Could not get a Sandbox bearer token.');
      sandboxToken = tokenData.token;
      bearerTokenField.value = sandboxToken;

      setStatus('Finding a registered notification ID for the Sandbox test account…');
      const ipnResponse = await fetch('/api/sandbox-ipn-list', {
        headers: { Authorization: `Bearer ${sandboxToken}` }, cache: 'no-store',
      });
      const ipnData = await ipnResponse.json();
      if (!ipnResponse.ok) throw new Error(ipnData.error || 'Could not load registered Sandbox IPNs.');
      if (!Array.isArray(ipnData.ipns) || ipnData.ipns.length === 0) {
        sandboxToken = '';
        throw new Error('No registered IPN was found for these Sandbox credentials. Register a Sandbox IPN first, then prepare again.');
      }

      ipnSelect.replaceChildren();
      for (const ipn of ipnData.ipns) {
        if (typeof ipn.ipn_id !== 'string' || !ipn.ipn_id) continue;
        const option = document.createElement('option');
        option.value = ipn.ipn_id;
        option.textContent = `${ipn.url || 'Registered IPN'}${ipn.created_date ? ` · ${ipn.created_date}` : ''}`;
        ipnSelect.append(option);
      }
      if (!ipnSelect.options.length) throw new Error('Pesapal returned no usable Sandbox notification IDs.');
      ipnSelect.disabled = false;
      ipnWrap.hidden = false;

      const order = JSON.parse(requestEditor.value);
      order.id = `DEMO-${Date.now()}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
      order.notification_id = ipnSelect.value;
      notificationIdField.value = ipnSelect.value;
      requestEditor.value = JSON.stringify(order, null, 2);
      sendButton.disabled = false;
      setStatus('Sandbox request is ready. Review the sample, then send when you’re ready.', 'success');
    } catch (error) {
      sandboxToken = '';
      setStatus(error.message, 'error');
    } finally {
      credentials.consumer_key = '';
      credentials.consumer_secret = '';
      prepareButton.disabled = false;
    }
  });

  ipnSelect.addEventListener('change', () => {
    try {
      const order = JSON.parse(requestEditor.value);
      order.notification_id = ipnSelect.value;
      notificationIdField.value = ipnSelect.value;
      requestEditor.value = JSON.stringify(order, null, 2);
    } catch {
      setStatus('The request body is not valid JSON. Correct it before sending.', 'error');
    }
  });

  submitOrderPlayground.addEventListener('submit', async (event) => {
    event.preventDefault();
    sandboxToken = bearerTokenField.value.trim() || sandboxToken;
    if (!sandboxToken || !notificationIdField.value.trim()) {
      setStatus('Enter or load a Sandbox bearer token and registered notification ID before sending.', 'error');
      sendButton.disabled = true;
      return;
    }
    let order;
    try {
      order = JSON.parse(requestEditor.value);
    } catch {
      setStatus('The request body must be valid JSON.', 'error');
      return;
    }
    order.notification_id = notificationIdField.value.trim();

    sendButton.disabled = true;
    prepareButton.disabled = true;
    resultPanel.hidden = true;
    checkoutLink.hidden = true;
    setStatus('Sending this order to Pesapal Sandbox…');
    const requestToken = sandboxToken;
    sandboxToken = '';
    try {
      const response = await fetch('/api/submit-sandbox-order', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, cache: 'no-store',
        body: JSON.stringify({ token: requestToken, order }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Pesapal Sandbox rejected this order request.');
      bearerTokenField.value = '';
      sandboxToken = '';
      try { sessionStorage.removeItem('pesapalSandboxAuth'); } catch { /* Ignore unavailable session storage. */ }
      const result = data.result;
      responseOutput.textContent = JSON.stringify(result, null, 2);
      resultPanel.hidden = false;
      if (typeof result?.redirect_url === 'string') {
        try {
          const checkout = new URL(result.redirect_url);
          if (checkout.protocol === 'https:' && checkout.hostname === 'cybqa.pesapal.com') {
            checkoutLink.href = checkout.href;
            checkoutLink.hidden = false;
          }
        } catch { /* Keep the response visible without creating an unverified external link. */ }
      }
      const rejected = Boolean(result?.error) || (result?.status != null && String(result.status) !== '200');
      const providerMessage = typeof result?.error?.message === 'string' ? result.error.message : '';
      setStatus(rejected ? (providerMessage || 'Pesapal returned an error response. Review the Sandbox response below.') : 'Pesapal Sandbox returned a response. The test token has been cleared.', rejected ? 'error' : 'success');
    } catch (error) {
      responseOutput.textContent = JSON.stringify({ error: error.message || 'The order request failed before Pesapal returned a response.' }, null, 2);
      resultPanel.hidden = false;
      checkoutLink.hidden = true;
      setStatus(error.message, 'error');
    } finally {
      prepareButton.disabled = false;
      sendButton.disabled = !bearerTokenField.value.trim() || !notificationIdField.value.trim();
    }
  });
}

async function initializeAssistant() {
  const panel = document.querySelector('#assistant-panel');
  if (!panel) return;
  const launcher = document.querySelector('#assistant-launcher');
  const close = document.querySelector('#assistant-close');
  const status = document.querySelector('#assistant-status');
  const messagesBox = document.querySelector('#assistant-messages');
  const form = document.querySelector('#assistant-form');
  const input = document.querySelector('#assistant-input');
  const send = document.querySelector('#assistant-send');
  const suggestions = document.querySelector('#assistant-suggestions');
  const history = [];
  let ready = false;
  let busy = false;

  const toggle = (open) => {
    panel.hidden = !open;
    launcher.setAttribute('aria-expanded', String(open));
    if (open) input.focus(); else launcher.focus();
  };
  launcher.addEventListener('click', () => toggle(panel.hidden));
  close.addEventListener('click', () => toggle(false));
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && !panel.hidden) toggle(false); });

  function addMessage(text, role, sources = []) {
    const article = document.createElement('article');
    article.className = `assistant-message assistant-message-${role}`;
    const p = document.createElement('p');
    p.textContent = text;
    article.append(p);
    for (const source of sources) {
      if (typeof source.href !== 'string' || !source.href.startsWith('/') || source.href.startsWith('//')) continue;
      const link = document.createElement('a');
      link.href = source.href;
      link.textContent = source.label || 'Source';
      article.append(link);
    }
    messagesBox.append(article);
    messagesBox.scrollTop = messagesBox.scrollHeight;
    return article;
  }

  function renderAnswer(paragraph, answer, sources) {
    const safeSources = new Map((sources || []).filter((source) => typeof source.href === 'string' && source.href.startsWith('/') && !source.href.startsWith('//')).map((source) => [source.href, source.label || 'Source']));
    const pattern = /\[([^\]]+)\]\((\/[^)\s]*)\)/g;
    let cursor = 0;
    for (const match of answer.matchAll(pattern)) {
      paragraph.append(document.createTextNode(answer.slice(cursor, match.index)));
      if (safeSources.has(match[2])) {
        const link = document.createElement('a');
        link.href = match[2];
        link.textContent = match[1];
        paragraph.append(link);
      } else {
        paragraph.append(document.createTextNode(match[0]));
      }
      cursor = match.index + match[0].length;
    }
    paragraph.append(document.createTextNode(answer.slice(cursor)));
  }

  async function ask(question) {
    if (!ready || busy || !question.trim()) return;
    busy = true;
    send.disabled = true;
    input.disabled = true;
    suggestions.hidden = true;
    addMessage(question, 'user');
    history.push({ role: 'user', content: question });
    const pending = addMessage('Checking the verified portal content…', 'bot');
    try {
      const page = window.location.pathname.replace(/\/+$/, '') || '/';
      const response = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ page, messages: history.slice(-12) }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Could not reach the AI service.');
      renderAnswer(pending.querySelector('p'), data.answer, data.sources);
      history.push({ role: 'assistant', content: data.answer });
    } catch (error) {
      pending.querySelector('p').textContent = error.message;
      history.pop();
    } finally {
      busy = false;
      send.disabled = !ready;
      input.disabled = !ready;
      input.focus();
      messagesBox.scrollTop = messagesBox.scrollHeight;
    }
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const question = input.value.trim();
    if (question) { input.value = ''; ask(question); }
  });
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) {
      event.preventDefault();
      if (input.value.trim() && ready && !busy) form.requestSubmit();
    }
  });
  suggestions.addEventListener('click', (event) => {
    const button = event.target.closest('[data-question]');
    if (button) ask(button.dataset.question);
  });

  fetch('/api/status').then((response) => response.json()).then((data) => {
    ready = data.ready === true;
    status.textContent = ready ? 'AI connected · answers grounded in verified page content' : 'AI backend is not configured in this preview';
    input.disabled = !ready;
    send.disabled = !ready;
    if (!ready) addMessage('The AI assistant is currently unavailable. Configure the selected AI provider key on the server to enable it. No questions are sent until then.', 'bot');
  }).catch(() => { status.textContent = 'Could not check AI service status'; });
}

const assistantMount = document.querySelector('#assistant-mount');
if (assistantMount) {
  fetch('/components/assistant-widget.html')
    .then((response) => {
      if (!response.ok) throw new Error('Assistant component unavailable');
      return response.text();
    })
    .then((markup) => {
      assistantMount.innerHTML = markup;
      initializeAssistant();
    })
    .catch(() => {
      assistantMount.textContent = 'Pesapal Assistant is unavailable in this preview.';
    });
}
