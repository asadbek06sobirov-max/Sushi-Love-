(function () {
  const css = `
    #splash{position:fixed;inset:0;z-index:100;display:flex;align-items:center;justify-content:center;overflow:hidden;background:#6DBB5A url('https://i.ibb.co/qLYfx8K3/IMG-9340.jpg') center/cover no-repeat;transition:opacity .7s ease,visibility .7s}
    #splash::before{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(109,187,90,.25),rgba(109,187,90,.9) 55%,rgba(109,187,90,.25))}
    #splash.hide{opacity:0;visibility:hidden}
    #splash .wrap{position:relative;display:flex;flex-direction:column;align-items:center;gap:14px;animation:splashIn .9s cubic-bezier(.2,.8,.2,1) both}
    #splash img{width:min(78vw,440px);height:auto;filter:drop-shadow(0 10px 30px rgba(0,0,0,.35))}
    #splash .tag{color:#fff;font:500 16px/1.3 Inter,system-ui,sans-serif;letter-spacing:.3px;opacity:.95}
    @keyframes splashIn{from{opacity:0;transform:translateY(24px) scale(.92)}to{opacity:1;transform:none}}
    @media (prefers-reduced-motion:reduce){#splash .wrap{animation:none}}
  `;
  const style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  const splash = document.createElement('div');
  splash.id = 'splash';
  splash.setAttribute('aria-hidden', 'true');
  splash.innerHTML = `
    <div class="wrap">
      <img src="images/logo.png" alt="Sushi Love" onerror="this.remove()">
      <span class="tag">сеть магазинов японской кухни</span>
    </div>`;
  document.body.prepend(splash);

  const start = performance.now();
  const finish = () => {
    splash.classList.add('hide');
    setTimeout(() => splash.remove(), 800);
  };
  const wait = Math.max(0, 3000 - (performance.now() - start));
  setTimeout(finish, wait);
})();
