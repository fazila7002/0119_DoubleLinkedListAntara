(() => {
  const mount = () => {
    if (!window.NFAddon) return setTimeout(mount, 20);
    NFAddon.setCustomerPanel(`
      <div class="nf-owner-card">
        <h3>Tap counter</h3>
        <button type="button" id="nf-blaze-order" class="nf-copy-link">Complete order</button>
        <p id="nf-blaze-taps" aria-live="polite">Order done in 0 taps</p>
      </div>`);
    NFAddon.setOwnerPanel(`
      <div class="nf-owner-grid">
        <div class="nf-owner-card">
          <h3>Kitchen display</h3>
          <p id="nf-kitchen-order">No new orders</p>
          <small>Offline mode: <strong id="nf-offline-state">orders saved</strong></small>
          <button type="button" id="nf-offline-toggle" class="nf-copy-link" aria-pressed="false" style="margin-top:8px">Toggle offline mode</button>
        </div>
      </div>`);

    let taps = 0;
    document.getElementById('nf-blaze-order')?.addEventListener('click', () => {
      taps += 1;
      document.getElementById('nf-blaze-taps').textContent = `Order done in ${taps} taps`;
      document.getElementById('nf-kitchen-order').textContent = `New order received · ${taps} taps`;
    });
    document.getElementById('nf-offline-toggle')?.addEventListener('click', event => {
      const next = event.currentTarget.getAttribute('aria-pressed') !== 'true';
      event.currentTarget.setAttribute('aria-pressed', String(next));
      document.getElementById('nf-offline-state').textContent = next ? 'orders saved locally' : 'orders saved';
    });
  };
  addEventListener('DOMContentLoaded', mount);
})();
