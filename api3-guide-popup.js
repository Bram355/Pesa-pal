(() => {
  const heroTags = document.querySelector('.api3-reference-hero-tags');
  const orbit = document.querySelector('.api3-reference-orbit');
  if (!heroTags || !orbit || document.querySelector('#api3-guide-dialog')) return;

  const launch = document.createElement('button');
  launch.type = 'button';
  launch.className = 'api3-guide-launch api3-guide-launch-orbit';
  launch.setAttribute('aria-haspopup', 'dialog');
  launch.setAttribute('aria-controls', 'api3-guide-dialog');
  launch.innerHTML = '<span aria-hidden="true">✦</span> Tap me for guidance';
  orbit.removeAttribute('aria-hidden');
  orbit.append(launch);

  const mobileLaunch = launch.cloneNode(true);
  mobileLaunch.className = 'api3-guide-launch api3-guide-launch-mobile';
  heroTags.insertAdjacentElement('afterend', mobileLaunch);

  const dialog = document.createElement('dialog');
  dialog.id = 'api3-guide-dialog';
  dialog.className = 'api3-guide-dialog';
  dialog.setAttribute('aria-labelledby', 'api3-guide-title');
  dialog.innerHTML = `
    <div class="api3-guide-dialog-head">
      <div><p class="api3-guide-eyebrow">YOUR PAYMENT JOURNEY</p><h2 id="api3-guide-title">From token to payment</h2></div>
      <button class="api3-guide-close" type="button" aria-label="Close guidance">×</button>
    </div>
    <p class="api3-guide-intro">Use Sandbox to practise first. Move to Live only when you have your own merchant credentials and a real callback/IPN endpoint.</p>
    <div class="api3-guide-envs">
      <section><span class="guide-env-pill sandbox-pill">SANDBOX · PRACTICE</span><p>Public demo keys and test cards. No real customer payment.</p><code>cybqa.pesapal.com/pesapalv3</code></section>
      <section><span class="guide-env-pill live-pill">LIVE · PRODUCTION</span><p>Your merchant keys. Orders can lead to real payments.</p><code>pay.pesapal.com/v3</code></section>
    </div>
    <ol class="api3-guide-steps">
      <li><span>1</span><div><strong>Get a token</strong><p>Choose the environment. Load Sandbox credentials or enter your Live merchant credentials.</p><a href="/how-to-integrate/e-commerce/api-30-json/authentication">Open Authentication →</a></div></li>
      <li><span>2</span><div><strong>Register an IPN</strong><p>Use the same environment and your own public notification URL. Save the IPN ID it returns.</p><a href="/how-to-integrate/e-commerce/api-30-json/registeripnurl">Open Register IPN →</a></div></li>
      <li><span>3</span><div><strong>Send an order</strong><p>In the same tab, prepare the request and review amount, currency, customer details, and callback URL. Live asks you to confirm.</p><a href="/how-to-integrate/e-commerce/api-30-json/submitorderrequest">Open Submit Order →</a></div></li>
      <li><span>4</span><div><strong>Check payment status</strong><p>Use Pesapal’s tracking ID. A callback or IPN is not proof of payment; verify status before fulfilment.</p><a href="/how-to-integrate/e-commerce/api-30-json/gettransactionstatus">Open Get Status →</a></div></li>
    </ol>
    <p class="api3-guide-note"><strong>Important:</strong> this portal registers your IPN URL but does not host the receiver or store orders. Your own backend must receive notifications and verify payment status.</p>
    <a class="api3-guide-full" href="/how-to-integrate/e-commerce/api-30-json/getting-started">Read the full step-by-step guide</a>
  `;
  document.body.append(dialog);

  const close = dialog.querySelector('.api3-guide-close');
  [launch, mobileLaunch].forEach((button) => button.addEventListener('click', () => dialog.showModal()));
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => dialog.close()));
})();
