(() => {
  const form = document.querySelector('#transaction-status-form');
  if (!form) return;
  const environmentField = document.querySelector('#txn-playground-environment');
  const trackingField = document.querySelector('#txn-playground-tracking-id');
  const tokenField = document.querySelector('#txn-playground-token');
  const submitButton = document.querySelector('#txn-playground-submit');
  const status = document.querySelector('#txn-playground-status');
  const result = document.querySelector('#txn-playground-result');
  const setStatus = (message, state = '') => {
    status.textContent = message;
    status.dataset.state = state;
  };
  const env = () => environmentField.value === 'live' ? 'live' : 'sandbox';
  const authKey = (value) => `pesapal${value === 'live' ? 'Live' : 'Sandbox'}Auth`;
  const trackingKey = (value) => `pesapal${value === 'live' ? 'Live' : 'Sandbox'}OrderTrackingId`;

  const loadValues = () => {
    const current = env();
    try {
      const last = sessionStorage.getItem('pesapalLastEnvironment');
      if (last === 'sandbox' || last === 'live') environmentField.value = last;
      const selected = env();
      trackingField.value = sessionStorage.getItem(trackingKey(selected)) || '';
      const saved = JSON.parse(sessionStorage.getItem(authKey(selected)) || (selected === 'sandbox' ? sessionStorage.getItem('pesapalSandboxAuth') : null) || 'null');
      tokenField.value = saved?.token && Number(saved.expiresAt) > Date.now() ? saved.token : '';
      setStatus(tokenField.value && trackingField.value
        ? `The ${selected === 'live' ? 'Live' : 'Sandbox'} token and tracking ID are ready.`
        : `Enter a ${selected === 'live' ? 'Live' : 'Sandbox'} tracking ID and use the matching token from Authentication.`);
    } catch {
      tokenField.value = '';
      trackingField.value = '';
      setStatus('Enter the tracking ID and bearer token to check status.');
    }
    result.hidden = true;
  };

  environmentField.addEventListener('change', loadValues);
  loadValues();
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const current = env();
    const token = tokenField.value.trim();
    const trackingId = trackingField.value.trim();
    if (!token || !trackingId) {
      setStatus('Enter a bearer token and order tracking ID.', 'error');
      return;
    }
    submitButton.disabled = true;
    result.hidden = true;
    setStatus(`Checking ${current === 'live' ? 'Live' : 'Sandbox'} transaction status...`);
    try {
      const query = new URLSearchParams({ environment: current, orderTrackingId: trackingId });
      const response = await fetch(`/api/transaction-status?${query}`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: 'no-store',
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Pesapal could not check this transaction.');
      result.querySelector('code').textContent = JSON.stringify(data.result, null, 2);
      result.hidden = false;
      const resultCode = Number(data.result?.status_code);
      const label = ({ 0: 'Invalid or pending', 1: 'Payment completed', 2: 'Payment failed', 3: 'Payment reversed' })[resultCode] || `Pesapal returned status ${data.result?.status ?? 'unknown'}`;
      const failed = Boolean(data.result?.error) || (data.result?.status != null && String(data.result.status) !== '200');
      setStatus(label, failed ? 'error' : 'success');
    } catch (error) {
      result.querySelector('code').textContent = JSON.stringify({ error: error.message }, null, 2);
      result.hidden = false;
      setStatus(error.message, 'error');
    } finally {
      submitButton.disabled = false;
    }
  });
})();
