(() => {
  const mount = () => {
    const form = document.querySelector('#contact form');
    if (!form || form.querySelector('#nf-email-fallback')) return;

    const emailText = [...document.querySelectorAll('#contact p')]
      .map(paragraph => paragraph.textContent.trim())
      .find(text => text.includes('@') || text.includes('[YOUR EMAIL]')) || '[YOUR EMAIL]';
    const fallback = document.createElement('div');
    fallback.id = 'nf-email-fallback';
    fallback.hidden = true;
    fallback.style.cssText = 'display:flex;flex-direction:column;gap:8px;margin-top:-10px';
    fallback.innerHTML = `
      <p style="margin:0;font-size:15px;color:#E4D3BD">Or email us directly</p>
      <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
        <span id="nf-direct-email" style="font-size:17px;font-weight:500">${emailText}</span>
        <button type="button" id="nf-copy-email" style="cursor:pointer;min-height:44px;padding:10px 18px;border-radius:999px;border:1.5px solid #D9B99A;background:transparent;color:#F2E4D1;font-weight:500">Copy email</button>
      </div>`;
    form.appendChild(fallback);

    const send = [...form.querySelectorAll('button')].find(button => button.textContent.trim() === 'Send');
    send?.addEventListener('click', () => {
      fallback.hidden = false;
    });

    document.getElementById('nf-copy-email')?.addEventListener('click', async event => {
      const email = document.getElementById('nf-direct-email').textContent;
      try {
        await navigator.clipboard.writeText(email);
        event.currentTarget.textContent = 'Email copied';
      } catch (_) {
        event.currentTarget.textContent = 'Copy unavailable';
      }
    });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();
