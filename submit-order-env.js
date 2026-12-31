(() => {
  const form = document.querySelector('#submitorder-playground-form');
  if (!form) return;

  const environmentField = document.querySelector('#submitorder-environment');
  const countryField = document.querySelector('#submitorder-sandbox-country');
  const countryLabel = document.querySelector('#submitorder-country-label');
  const tokenField = document.querySelector('#submitorder-bearer-token');
  const notificationField = document.querySelector('#submitorder-notification-id');
  const prepareButton = document.querySelector('#submitorder-prepare');
  const sendButton = form.querySelector('.submitorder-send');
  const requestEditor = document.querySelector('#submitorder-json');
  const status = document.querySelector('#submitorder-playground-status');
  const ipnWrap = document.querySelector('.submitorder-ipn-choice');
  const ipnSelect = document.querySelector('#submitorder-ipn-select');
  const resultPanel = document.querySelector('#submitorder-playground-result');
  const responseOutput = document.querySelector('#submitorder-response-json');
  const resultTitle = document.querySelector('#submitorder-result-title');
  const checkoutLink = document.querySelector('#submitorder-checkout-link');
  const statusLink = document.querySelector('#submitorder-status-link');
  let activeToken = '';

  const environment = () => environmentField.value === 'live' ? 'live' : 'sandbox';
  const name = (env = environment()) => env === 'live' ? 'Live' : 'Sandbox';
  const authKey = (env) => `pesapal${env === 'live' ? 'Live' : 'Sandbox'}Auth`;
  const ipnKey = (env) => env === 'live' ? 'pesapalLiveNotificationId' : 'pesapalSandboxNotificationId';
  const setStatus = (message, state = '') => {
    status.textContent = message;
    status.dataset.state = state;
  };

  const readAuth = (env) => {
    try {
      const legacy = env === 'sandbox' ? sessionStorage.getItem('pesapalSandboxAuth') : null;
      const saved = JSON.parse(sessionStorage.getItem(authKey(env)) || legacy || 'null');
      if (saved?.token && Number(saved.expiresAt) > Date.now()) return saved;
      if (saved) sessionStorage.removeItem(authKey(env));
    } catch { /* The form can still use a token entered directly. */ }
    return null;
  };

  const refreshEnvironment = () => {
    const env = environment();
    const saved = readAuth(env);
    activeToken = saved?.token || '';
    tokenField.value = activeToken;
    try { notificationField.value = sessionStorage.getItem(ipnKey(env)) || ''; } catch { notificationField.value = ''; }
    countryField.hidden = env !== 'sandbox';
    countryLabel.hidden = env !== 'sandbox';
    sendButton.textContent = `Send ${name(env)} request`;
    resultTitle.textContent = `Pesapal ${name(env)} response`;
    if (activeToken && notificationField.value) {
      try {
        const order = JSON.parse(requestEditor.value);
        if (!order.id) order.id = `${env === 'live' ? 'LIVE' : 'DEMO'}-${Date.now()}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
        order.notification_id = notificationField.value;
        requestEditor.value = JSON.stringify(order, null, 2);
      } catch { /* The JSON editor reports invalid request bodies when prepared. */ }
    }
    sendButton.disabled = !activeToken || !notificationField.value;
    ipnWrap.hidden = true;
    resultPanel.hidden = true;
    checkoutLink.hidden = true;
    statusLink.hidden = true;
    setStatus(activeToken && notificationField.value
      ? `Your ${name(env)} bearer token and registered IPN are ready. Review the order and send it here.`
      : `Request a ${name(env)} token and register a ${name(env)} IPN in this tab, then prepare the order.`, activeToken && notificationField.value ? 'success' : '');
  };

  environmentField.addEventListener('change', refreshEnvironment);
  tokenField.addEventListener('input', () => {
    activeToken = tokenField.value.trim();
    sendButton.disabled = !activeToken || !notificationField.value.trim();
  });
  notificationField.addEventListener('input', () => {
    sendButton.disabled = !tokenField.value.trim() || !notificationField.value.trim();
  });
  try {
    const lastEnvironment = sessionStorage.getItem('pesapalLastEnvironment');
    if (lastEnvironment === 'sandbox' || lastEnvironment === 'live') environmentField.value = lastEnvironment;
  } catch { /* Use the Sandbox default if session storage is unavailable. */ }
  refreshEnvironment();

  prepareButton.addEventListener('click', async (event) => {
    event.preventDefault();
    event.stopImmediatePropagation();
    const env = environment();
    prepareButton.disabled = true;
    sendButton.disabled = true;
    ipnWrap.hidden = false;
    ipnSelect.disabled = true;
    ipnSelect.replaceChildren(new Option(`Loading ${name(env)} IPNs...`, ''));
    resultPanel.hidden = true;
    checkoutLink.hidden = true;
    statusLink.hidden = true;
    let credentials;

    try {
      let saved = readAuth(env);
      if (!saved && env === 'sandbox') {
        setStatus(`Loading ${countryField.value} Sandbox credentials...`);
        const details = await loadSandboxCredentials(countryField.value || 'Kenya');
        credentials = { consumer_key: details.consumer_key, consumer_secret: details.consumer_secret };
        const response = await fetch('/api/request-token', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          cache: 'no-store',
          body: JSON.stringify({ environment: env, ...credentials }),
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || 'Could not get a Sandbox bearer token.');
        const expiry = data.expiryDate ? Date.parse(data.expiryDate) : NaN;
        saved = { token: data.token, expiresAt: Number.isFinite(expiry) ? expiry : Date.now() + 5 * 60 * 1000, environment: env };
        try {
          sessionStorage.setItem(authKey(env), JSON.stringify(saved));
          sessionStorage.setItem('pesapalSandboxAuth', JSON.stringify(saved));
        } catch { /* The token remains in memory for this request. */ }
      }
      const token = tokenField.value.trim() || saved?.token;
      if (!token) throw new Error(`Request a ${name(env)} token on Authentication first, or enter a token above.`);
      if (saved?.token === token && Number(saved.expiresAt) <= Date.now()) {
        try { sessionStorage.removeItem(authKey(env)); } catch { /* Ignore unavailable storage. */ }
        throw new Error(`The ${name(env)} token expired. Request a fresh token, then prepare again.`);
      }
      activeToken = token;
      tokenField.value = token;

      setStatus(`Loading registered ${name(env)} IPNs...`);
      const response = await fetch(`/api/ipn-list?environment=${env}`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: 'no-store',
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || `Could not load ${name(env)} IPNs.`);
      if (!Array.isArray(data.ipns) || !data.ipns.length) throw new Error(`No registered ${name(env)} IPN was found. Register one first, then prepare again.`);

      const previousId = sessionStorage.getItem(ipnKey(env)) || notificationField.value.trim();
      ipnSelect.replaceChildren();
      data.ipns.forEach((ipn) => {
        if (typeof ipn.ipn_id !== 'string' || !ipn.ipn_id) return;
        const option = new Option(`${ipn.url || 'Registered IPN'}${ipn.created_date ? ` · ${ipn.created_date}` : ''}`, ipn.ipn_id);
        ipnSelect.append(option);
      });
      if (!ipnSelect.options.length) throw new Error(`Pesapal returned no usable ${name(env)} notification IDs.`);
      if (previousId && [...ipnSelect.options].some((option) => option.value === previousId)) ipnSelect.value = previousId;
      ipnSelect.disabled = false;
      notificationField.value = ipnSelect.value;
      try { sessionStorage.setItem(ipnKey(env), ipnSelect.value); } catch { /* Keep it in the form. */ }

      const order = JSON.parse(requestEditor.value);
      order.id = `${env === 'live' ? 'LIVE' : 'DEMO'}-${Date.now()}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
      order.notification_id = ipnSelect.value;
      requestEditor.value = JSON.stringify(order, null, 2);
      sendButton.disabled = false;
      setStatus(`${name(env)} token and IPN ID selected. Review the order, then send it.`, 'success');
    } catch (error) {
      setStatus(error.message, 'error');
    } finally {
      if (credentials) {
        credentials.consumer_key = '';
        credentials.consumer_secret = '';
      }
      prepareButton.disabled = false;
    }
  }, true);

  ipnSelect.addEventListener('change', (event) => {
    event.stopImmediatePropagation();
    try {
      const order = JSON.parse(requestEditor.value);
      order.notification_id = ipnSelect.value;
      requestEditor.value = JSON.stringify(order, null, 2);
      notificationField.value = ipnSelect.value;
      sessionStorage.setItem(ipnKey(environment()), ipnSelect.value);
      sendButton.disabled = !activeToken || !notificationField.value;
    } catch {
      setStatus('The request body is not valid JSON. Correct it before sending.', 'error');
    }
  }, true);

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    event.stopImmediatePropagation();
    const env = environment();
    const token = tokenField.value.trim() || activeToken;
    if (!token || !notificationField.value.trim()) {
      setStatus(`Enter or load a ${name(env)} bearer token and registered IPN ID before sending.`, 'error');
      return;
    }
    if (env === 'live' && !window.confirm('This sends the order to Pesapal Production and can create a real payment request. Continue?')) return;

    let order;
    try {
      order = JSON.parse(requestEditor.value);
    } catch {
      setStatus('The request body must be valid JSON.', 'error');
      return;
    }
    order.notification_id = notificationField.value.trim();
    prepareButton.disabled = true;
    sendButton.disabled = true;
    resultPanel.hidden = true;
    checkoutLink.hidden = true;
    statusLink.hidden = true;
    setStatus(`Sending this order to Pesapal ${name(env)}...`);
    try {
      const response = await fetch('/api/submit-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        cache: 'no-store',
        body: JSON.stringify({ environment: env, token, order }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || `Pesapal ${name(env)} rejected the order request.`);
      const result = data.result;
      responseOutput.textContent = JSON.stringify(result, null, 2);
      resultPanel.hidden = false;
      if (typeof result?.order_tracking_id === 'string' && result.order_tracking_id) {
        try { sessionStorage.setItem(`pesapal${env === 'live' ? 'Live' : 'Sandbox'}OrderTrackingId`, result.order_tracking_id); } catch { /* Keep the response available on this page. */ }
        statusLink.href = '/how-to-integrate/e-commerce/api-30-json/gettransactionstatus';
        statusLink.hidden = false;
      }
      if (typeof result?.redirect_url === 'string') {
        try {
          const checkout = new URL(result.redirect_url);
          const expectedHost = env === 'live' ? 'pay.pesapal.com' : 'cybqa.pesapal.com';
          if (checkout.protocol === 'https:' && checkout.hostname === expectedHost) {
            checkoutLink.href = checkout.href;
            checkoutLink.hidden = false;
          }
        } catch { /* Show the response without an unverified link. */ }
      }
      const failed = Boolean(result?.error) || (result?.status != null && String(result.status) !== '200');
      const message = typeof result?.error?.message === 'string' ? result.error.message : `Pesapal ${name(env)} returned a response.`;
      setStatus(message, failed ? 'error' : 'success');
    } catch (error) {
      responseOutput.textContent = JSON.stringify({ error: error.message }, null, 2);
      resultPanel.hidden = false;
      setStatus(error.message, 'error');
    } finally {
      prepareButton.disabled = false;
      sendButton.disabled = !tokenField.value.trim() || !notificationField.value.trim();
    }
  }, true);
})();
