(() => {
  const storageKey = 'nf-last-demo';
  const demoCopy = {
    'Halden Dental': 'I’m interested in a booking system like Halden Dental.',
    'Blaze POS': 'I’m interested in a point-of-sale system like Blaze POS.',
    'Plinth Estimates': 'I’m interested in an estimating system like Plinth Estimates.',
    'Crumb Club': 'I’m interested in a loyalty system like Crumb Club.',
    'Arkwell Builders': 'I’m interested in a website and lead system like Arkwell Builders.'
  };

  const readLast = () => {
    try { return sessionStorage.getItem(storageKey) || ''; } catch (_) { return ''; }
  };
  const saveLast = name => {
    try { sessionStorage.setItem(storageKey, name); } catch (_) {}
  };

  const ensurePackageSelect = () => {
    const form = document.querySelector('#contact form');
    if (!form || document.getElementById('f-package')) return;
    const wrap = document.createElement('div');
    wrap.innerHTML = `
      <label for="f-package" style="display:block;font-size:13px;letter-spacing:.14em;color:#D9B99A">PACKAGE</label>
      <select id="f-package" style="display:block;width:100%;box-sizing:border-box;margin-top:8px;padding:12px 0;font-family:inherit;font-size:20px;color:#F2E4D1;background:#1F3B2E;border:0;border-bottom:1px solid #5B7768;border-radius:0">
        <option>Custom website</option><option>Website + system</option><option>Business system</option>
      </select>`;
    const needs = form.querySelector('#f-need')?.closest('div');
    if (needs) form.insertBefore(wrap, needs);
  };

  const prefill = name => {
    ensurePackageSelect();
    const packageSelect = document.getElementById('f-package');
    const needs = document.getElementById('f-need');
    if (packageSelect) packageSelect.value = name ? 'Website + system' : 'Custom website';
    if (needs && name && demoCopy[name]) needs.value = demoCopy[name];
  };

  const trackPopup = () => {
    const dialog = document.querySelector('[role="dialog"][aria-modal="true"]');
    if (!dialog) return;
    const name = dialog.getAttribute('aria-label');
    if (demoCopy[name]) saveLast(name);
  };

  const wireSixth = () => {
    const sixth = [...document.querySelectorAll('button[aria-label]')]
      .find(button => button.getAttribute('aria-label')?.startsWith('Your project here'));
    if (!sixth || sixth.dataset.nfCta) return;
    sixth.dataset.nfCta = 'true';
    sixth.addEventListener('click', event => {
      event.preventDefault();
      event.stopPropagation();
      prefill(readLast());
      document.getElementById('contact')?.scrollIntoView({
        behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
      });
    });
  };

  addEventListener('load', () => {
    ensurePackageSelect();
    prefill(readLast());
    wireSixth();
    new MutationObserver(() => {
      trackPopup();
      wireSixth();
    }).observe(document.body, { childList: true, subtree: true });
  });
})();
