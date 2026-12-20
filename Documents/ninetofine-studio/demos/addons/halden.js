(() => {
  const mount = () => {
    if (!window.NFAddon) return setTimeout(mount, 20);
    NFAddon.setCustomerPanel(`
      <div class="nf-owner-card">
        <h3>Night mode simulation</h3>
        <p>Clinic status: <strong>Closed</strong></p>
        <button type="button" id="nf-night-run" class="nf-copy-link">Run night mode</button>
        <div id="nf-night-log" aria-live="polite" style="margin-top:12px"></div>
      </div>`);
    NFAddon.setOwnerPanel(`
      <div class="nf-owner-card">
        <h3>Today's bookings</h3>
        <ul id="nf-hd-bookings"><li>Maya · 09:30 · Check-up</li><li>Leo · 11:00 · Cleaning</li></ul>
      </div>`);

    const run = document.getElementById('nf-night-run');
    run?.addEventListener('click', () => {
      const log = document.getElementById('nf-night-log');
      const bookings = document.getElementById('nf-hd-bookings');
      log.innerHTML = `
        <p><strong>02:13</strong> · Patient booking arrives</p>
        <div class="nf-owner-card"><strong>Automatic confirmation preview</strong><br>Hi Maya. Your booking is confirmed.</div>
        <div class="nf-owner-card" style="margin-top:8px"><strong>H-1 reminder preview</strong><br>Your visit is tomorrow at 09:30.</div>`;
      if (bookings) bookings.insertAdjacentHTML('afterbegin', '<li>Maya · 09:30 · Late booking · new</li>');
    });
  };
  addEventListener('DOMContentLoaded', mount);
})();
