(() => {
  const labels = [
    ['#pricing', 'Prices'],
    ['#why', 'Why us'],
    ['#contact', 'Start']
  ];
  const addLabels = () => {
    labels.forEach(([href, text]) => {
      const link = [...document.querySelectorAll('a[href]')].find(a => a.getAttribute('href') === href);
      if (!link || link.querySelector('[data-nf-strip-label]')) return;
      link.setAttribute('aria-label', text);
      const label = document.createElement('span');
      label.dataset.nfStripLabel = '';
      label.textContent = text;
      label.style.cssText = 'position:absolute;top:52px;left:50%;transform:translateX(-50%);color:#F2E4D1;font-size:12px;font-weight:600;white-space:nowrap;text-shadow:0 1px 2px #183126';
      link.appendChild(label);
    });
  };
  addEventListener('load', () => {
    addLabels();
    new MutationObserver(addLabels).observe(document.body, { childList: true, subtree: true });
  });
})();
