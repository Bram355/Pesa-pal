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
      status.textContent = 'Credentials will load from Pesapal when requested.';
    }
    return;
  }

  if (output) output.textContent = '';
  if (status) {
    status.hidden = false;
    status.textContent = 'Loading official sandbox credentials from Pesapal…';
  }
  try {
    const response = await fetch('/api/sandbox-credentials', { cache: 'no-store' });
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

document.addEventListener('click', (event) => {
  const choice = event.target.closest('.ipn-form-choice');
  if (!choice) return;
  const environment = choice.dataset.environment;
  if (!['sandbox', 'live'].includes(environment)) return;
  const environmentField = document.querySelector('#ipn-environment');
  if (environmentField) environmentField.value = environment;
  choice.parentElement.querySelectorAll('.ipn-form-choice').forEach((button) => {
    const selected = button === choice;
    button.classList.toggle('is-selected', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
});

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
    status.textContent = 'Registration completed. Credentials have been cleared from the form.';
  } catch (error) {
    status.textContent = `${error.message} Credentials have been cleared from the form.`;
  } finally {
    consumerKey.value = '';
    consumerSecret.value = '';
    submit.disabled = false;
    submit.innerHTML = 'Register IPN URL <span aria-hidden="true">&rarr;</span>';
  }
});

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
  suggestions.addEventListener('click', (event) => {
    const button = event.target.closest('[data-question]');
    if (button) ask(button.dataset.question);
  });

  fetch('/api/status').then((response) => response.json()).then((data) => {
    ready = data.ready === true;
    status.textContent = ready ? 'AI connected · answers grounded in verified page content' : 'AI backend is not configured in this preview';
    input.disabled = !ready;
    send.disabled = !ready;
    if (!ready) addMessage('The AI assistant is currently unavailable. Configure OPENAI_API_KEY on the local server to enable it. No questions are sent until then.', 'bot');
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
