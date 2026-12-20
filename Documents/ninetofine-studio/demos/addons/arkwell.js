(() => {
  const mount = () => {
    if (!window.NFAddon) return setTimeout(mount, 20);
    NFAddon.setCustomerPanel(`
      <form id="nf-arkwell-form" class="nf-owner-grid">
        <div class="nf-owner-card">
          <h3>Request a site survey</h3>
          <label>Name<br><input id="nf-arkwell-name" required></label>
          <label style="display:block;margin-top:8px">Email<br><input id="nf-arkwell-email" type="email" required></label>
          <button type="submit" class="nf-copy-link" style="margin-top:12px">Request survey</button>
          <p id="nf-arkwell-status" aria-live="polite"></p>
        </div>
      </form>`);
    NFAddon.setOwnerPanel(`
      <div class="nf-owner-grid">
        <div class="nf-owner-card"><h3>New</h3><div id="nf-arkwell-new"></div></div>
        <div class="nf-owner-card"><h3>Contacted</h3></div>
        <div class="nf-owner-card"><h3>Survey booked</h3></div>
      </div>`);

    document.getElementById('nf-arkwell-form')?.addEventListener('submit', event => {
      event.preventDefault();
      const name = document.getElementById('nf-arkwell-name').value.trim();
      if (!name) return;
      document.getElementById('nf-arkwell-status').textContent = 'Request saved for this demo.';
      document.getElementById('nf-arkwell-new').innerHTML = `<p><strong>${name}</strong><br>New site survey request</p>`;
    });
  };
  addEventListener('DOMContentLoaded', mount);
})();
