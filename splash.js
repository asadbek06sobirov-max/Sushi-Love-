(function () {

  const css = `

    #splash{position:fixed;inset:0;z-index:100;display:flex;flex-direction:column;align-items:center;justify-content:center;overflow:hidden;background:#6DBB5A url('https://i.ibb.co/QFXL27sb/IMG-9341.jpg') center/cover no-repeat;transition:opacity .7s ease,visibility .7s}

    #splash::before{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(109,187,90,.3),rgba(109,187,90,.88) 45%,rgba(109,187,90,.88) 60%,rgba(109,187,90,.3))}

    #splash.hide{opacity:0;visibility:hidden}

    #splash .logo{position:relative;display:flex;align-items:center;gap:10px;font:800 46px/1 Unbounded,Inter,system-ui,sans-serif;color:#fff;letter-spacing:2px}

    #splash .logo .w{display:inline-block;opacity:0}

    #splash .heart{position:absolute;left:50%;top:-70px;transform:translateX(-50%);font-size:54px;opacity:0}

    #splash .sub{position:relative;margin-top:22px;color:#fff;font:500 17px/1.3 Inter,system-ui,sans-serif;opacity:0}

    #splash .slide-l{animation:fromLeft .7s cubic-bezier(.2,.8,.2,1) .2s forwards}

    #splash .slide-r{animation:fromRight .7s cubic-bezier(.2,.8,.2,1) .2s forwards}

    #splash .drop{animation:drop .8s cubic-bezier(.3,1.4,.6,1) .8s forwards}

    #splash .fade{animation:fadeIn .6s ease 1.5s forwards}

    @keyframes fromLeft{from{opacity:0;transform:translateX(-140px)}to{opacity:1;transform:none}}

    @keyframes fromRight{from{opacity:0;transform:translateX(140px)}to{opacity:1;transform:none}}

    @keyframes drop{0%{opacity:0;top:-70px}60%{opacity:1}100%{opacity:1;top:-6px}}

    @keyframes fadeIn{to{opacity:1}}

    @media (prefers-reduced-motion:reduce){#splash *{animation:none!important;opacity:1!important}#splash .heart{top:-6px}}

  `;

  const style = document.createElement('style');

  style.textContent = css;

  document.head.appendChild(style);



  const splash = document.createElement('div');

  splash.id = 'splash';

  splash.setAttribute('aria-hidden', 'true');

  splash.innerHTML = `

    <div class="logo">

      <span class="slide-l" style="opacity:0">СУШИ</span>

      <span class="heart drop">❤️</span>

      <span class="slide-r" style="opacity:0">LOVE</span>

    </div>

    <div class="sub fade">Сет магазина японский кухни</div>`;

  document.body.prepend(splash);



  const start = performance.now();

  const finish = () => {

    splash.classList.add('hide');

    setTimeout(() => splash.remove(), 800);

  };

  setTimeout(finish, Math.max(0, 3000 - (performance.now() - start)));

})();
