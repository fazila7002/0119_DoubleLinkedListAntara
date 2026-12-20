(() => {
  const mount = () => {
    if (!window.NFAddon) return setTimeout(mount, 20);
    NFAddon.setCustomerPanel(`
      <div class="nf-owner-card">
        <h3>Member stamp card</h3>
        <button type="button" id="nf-crumb-stamp" class="nf-copy-link" style="border-radius:50%;width:64px;height:64px;padding:0">Stamp</button>
        <div id="nf-crumb-card" style="display:flex;gap:8px;margin-top:12px" aria-live="polite">
          <span class="nf-owner-card nf-crumb-stamp-dot">1</span><span class="nf-owner-card">2</span><span class="nf-owner-card">3</span>
        </div>
      </div>`);
    NFAddon.setOwnerPanel(`
      <div class="nf-owner-card">
        <span class="nf-demo-data">Demo data</span>
        <h3>Customers who came back this week</h3>
        <p><strong>18</strong> customers · Demo data</p>
        <ul><li>Ada · 3 visits</li><li>Sam · 2 visits</li><li>Jo · 2 visits</li></ul>
      </div>`);
    document.getElementById('nf-crumb-stamp')?.addEventListener('click', event => {
      const card = document.getElementById('nf-crumb-card');
      const stamp = card.querySelector('.nf-crumb-stamp-dot');
      stamp.style.animation = 'nfStamp .55s cubic-bezier(.2,1.7,.4,1)';
      stamp.textContent = '✓';
      setTimeout(() => { stamp.style.animation = ''; }, 600);
    });
  };
  addEventListener('DOMContentLoaded', mount);
})();
