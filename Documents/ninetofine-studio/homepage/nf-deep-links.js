(() => {
  const demos = [
    ['#demo/halden-dental', 'Halden Dental'],
    ['#demo/blaze-pos', 'Blaze POS'],
    ['#demo/plinth-estimates', 'Plinth Estimates'],
    ['#demo/crumb-club', 'Crumb Club'],
    ['#demo/arkwell-builders', 'Arkwell Builders']
  ];

  const openDemo = () => {
    const match = demos.find(([hash]) => location.hash === hash);
    if (!match) return;
    const name = match[1];
    document.querySelector('#work')?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    const button = [...document.querySelectorAll('button[aria-label]')]
      .find(element => element.getAttribute('aria-label')?.startsWith(name + ','));
    button?.click();
  };

  const addCopyButton = () => {
    const dialog = document.querySelector('[role="dialog"][aria-modal="true"]');
    if (!dialog || dialog.querySelector('[data-nf-copy-home]')) return;
    const name = dialog.getAttribute('aria-label');
    const entry = demos.find(([, demoName]) => demoName === name);
    if (!entry) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.nfCopyHome = '';
    button.setAttribute('aria-label', 'Copy link to this demo');
    button.style.cssText = 'cursor:pointer;min-height:44px;padding:13px 22px;border-radius:999px;border:1.5px solid #1F3B2E;background:#FBF3E8;color:#1F3B2E;font-weight:500';
    button.textContent = 'Copy link to this demo';
    button.addEventListener('click', async () => {
      const url = location.origin + location.pathname + entry[0];
      try {
        await navigator.clipboard.writeText(url);
        button.textContent = 'Link copied';
      } catch (_) {
        button.textContent = 'Link ready';
      }
    });
    const actions = dialog.querySelector('div:last-child');
    actions?.appendChild(button);
  };

  addEventListener('hashchange', openDemo);
  addEventListener('load', () => {
    openDemo();
    new MutationObserver(addCopyButton).observe(document.body, { childList: true, subtree: true });
  });
})();
