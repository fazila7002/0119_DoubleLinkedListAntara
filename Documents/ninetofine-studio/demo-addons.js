(() => {
  const root = document.documentElement;
  const demo = document.currentScript?.dataset?.nfDemo;
  if (!demo) return;

  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = new URL('./demo-addons.css', document.currentScript.src).href;
  document.head.appendChild(css);
  const motion = document.createElement('link');
  motion.rel = 'stylesheet';
  motion.href = new URL('./nf-reduced-motion.css', document.currentScript.src).href;
  document.head.appendChild(motion);

  const map = {
    halden: { name: 'Halden Dental', hash: '#demo/halden-dental', problem: 'Booking by chat eats your whole day.' },
    blaze: { name: 'Blaze POS', hash: '#demo/blaze-pos', problem: 'A slow counter makes every order feel harder.' },
    plinth: { name: 'Plinth Estimates', hash: '#demo/plinth-estimates', problem: 'Quote calculations keep interrupting the work.' },
    crumb: { name: 'Crumb Club', hash: '#demo/crumb-club', problem: 'Regular customers get lost between visits.' },
    arkwell: { name: 'Arkwell Builders', hash: '#demo/arkwell-builders', problem: 'Project enquiries disappear after the first call.' }
  };

  const mount = () => {
    if (document.querySelector('.nf-demo-addon')) return;
    const info = map[demo];
    const section = document.createElement('section');
    section.className = 'nf-demo-addon';
    section.dataset.view = 'customer';
    section.setAttribute('aria-label', `${info.name} view`);
    section.innerHTML = `
      <div class="nf-addon-top">
        <p class="nf-addon-problem">${info.problem}</p>
        <div class="nf-view-toggle" role="group" aria-label="Choose demo view">
          <button type="button" data-nf-view="customer" aria-pressed="true">Customer view</button>
          <button type="button" data-nf-view="owner" aria-pressed="false">Owner view</button>
        </div>
      </div>
      <button type="button" class="nf-copy-link" data-nf-copy>Copy link to this demo</button>
      <div class="nf-owner-panel" aria-live="polite">
        <div class="nf-owner-placeholder nf-owner-grid"></div>
      </div>`;
    document.body.appendChild(section);

    const setView = view => {
      section.dataset.view = view;
      section.querySelectorAll('[data-nf-view]').forEach(button => {
        button.setAttribute('aria-pressed', String(button.dataset.nfView === view));
      });
      section.querySelector('.nf-owner-panel').classList.toggle('is-open', view === 'owner');
    };
    section.querySelectorAll('[data-nf-view]').forEach(button =>
      button.addEventListener('click', () => setView(button.dataset.nfView)));

    section.querySelector('[data-nf-copy]').addEventListener('click', async event => {
      const url = location.origin + location.pathname + info.hash;
      try {
        await navigator.clipboard.writeText(url);
        event.currentTarget.textContent = 'Link copied';
      } catch (_) {
        event.currentTarget.textContent = 'Link ready';
      }
    });

    window.NFAddon = window.NFAddon || {};
    window.NFAddon.setOwnerPanel = html => {
      section.querySelector('.nf-owner-placeholder').innerHTML = html;
    };
    window.NFAddon.setCustomerPanel = html => {
      const panel = document.createElement('div');
      panel.className = 'nf-customer-addon';
      panel.innerHTML = html;
      section.insertBefore(panel, section.querySelector('.nf-copy-link'));
    };
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }

  try {
    if (location.hash.startsWith('#demo/')) {
      const target = document.querySelector('.nf-demo-addon');
      requestAnimationFrame(() => target?.scrollIntoView({ behavior: root.matches?.('(prefers-reduced-motion: reduce)') ? 'auto' : 'smooth' }));
    }
  } catch (_) {}
})();
