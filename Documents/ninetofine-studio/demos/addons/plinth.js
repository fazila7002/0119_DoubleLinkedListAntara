(() => {
  const mount = () => {
    if (!window.NFAddon) return setTimeout(mount, 20);
    NFAddon.setCustomerPanel(`
      <div class="nf-owner-grid">
        <div class="nf-owner-card">
          <h3>Live estimate</h3>
          <label>Room size <input id="nf-plinth-size" type="range" min="10" max="100" value="40"></label>
          <label>Finish level <input id="nf-plinth-finish" type="range" min="1" max="3" value="2"></label>
          <p>Estimated price: <strong id="nf-plinth-price">$Demo data</strong></p>
          <button type="button" id="nf-plinth-preview" class="nf-copy-link">Preview quote</button>
        </div>
        <article id="nf-plinth-quote" class="nf-owner-card" style="display:none">
          <h3>Plinth quote</h3>
          <p id="nf-plinth-quote-detail"></p>
        </article>
      </div>`);
    NFAddon.setOwnerPanel(`
      <div class="nf-owner-card">
        <h3>Quote status timeline</h3>
        <ol><li>Sent</li><li id="nf-plinth-opened">Opened by client</li><li id="nf-plinth-accepted">Accepted</li></ol>
        <button type="button" id="nf-plinth-simulate" class="nf-copy-link">Simulate response</button>
      </div>`);

    const update = () => {
      const size = +document.getElementById('nf-plinth-size').value;
      const finish = +document.getElementById('nf-plinth-finish').value;
      const price = size * (120 + finish * 40);
      document.getElementById('nf-plinth-price').textContent = `$${price.toLocaleString()} · Demo data`;
      document.getElementById('nf-plinth-quote-detail').textContent = `Room size ${size} · Finish level ${finish} · $${price.toLocaleString()} · Demo data`;
    };
    document.getElementById('nf-plinth-size')?.addEventListener('input', update);
    document.getElementById('nf-plinth-finish')?.addEventListener('input', update);
    document.getElementById('nf-plinth-preview')?.addEventListener('click', () => {
      update();
      document.getElementById('nf-plinth-quote').style.display = 'block';
      window.print();
    });
    document.getElementById('nf-plinth-simulate')?.addEventListener('click', () => {
      document.getElementById('nf-plinth-opened').style.fontWeight = '700';
      document.getElementById('nf-plinth-accepted').style.fontWeight = '700';
    });
    update();
  };
  addEventListener('DOMContentLoaded', mount);
})();
