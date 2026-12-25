(function () {

  const BG = 'https://i.ibb.co/QFXL27sb/IMG-9341.jpg';

  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;



  const css = `

    #splash{position:fixed;inset:0;z-index:100;overflow:hidden;display:flex;align-items:center;justify-content:center;background:#0b1a0e;transition:opacity .6s ease,visibility .6s}

    #splash.hide{opacity:0;visibility:hidden}

    #splash .bg{position:absolute;inset:-3%;background:url('${BG}') center/cover no-repeat;transform:scale(1.08);animation:splashBg 3s ease-out forwards}

    #splash::before{content:"";position:absolute;inset:0;z-index:1;background:linear-gradient(180deg,rgba(11,26,14,.75) 0%,rgba(11,26,14,.35) 35%,rgba(11,26,14,.35) 60%,rgba(11,26,14,.85) 100%)}

    #splash .row{position:relative;z-index:2;display:flex;align-items:center;justify-content:center;width:100%;padding:0 12px;white-space:nowrap}

    #splash .w{display:inline-block;font:800 clamp(30px,11vw,52px)/1 Unbounded,Inter,system-ui,sans-serif;color:#fff;letter-spacing:1px;text-shadow:0 4px 20px rgba(0,0,0,.5)}

    #splash .left{opacity:0;transform:translateX(-110vw);animation:wordLeft .6s cubic-bezier(.3,1.4,.5,1) 0s forwards}

    #splash .right{opacity:0;transform:translateX(110vw);animation:wordRight .6s cubic-bezier(.3,1.4,.5,1) 0s forwards}

    #splash .heart{position:absolute;left:50%;top:-40vh;transform:translateX(-50%);font-size:clamp(28px,9vw,44px);line-height:1;filter:drop-shadow(0 6px 14px rgba(255,77,77,.6));opacity:0;animation:heartFall .55s cubic-bezier(.3,1.5,.6,1) .55s forwards}

    #splash .sub{position:absolute;left:0;right:0;top:calc(50% + clamp(40px,12vw,60px));z-index:2;text-align:center;font:500 clamp(13px,3.8vw,16px)/1.3 Inter,system-ui,sans-serif;color:#fff;text-shadow:0 2px 10px rgba(0,0,0,.5);opacity:0;animation:subIn .5s ease .9s forwards}

    @keyframes splashBg{from{transform:scale(1.08)}to{transform:scale(1)}}

    @keyframes wordLeft{0%{opacity:1;transform:translateX(-110vw)}45%{opacity:1;transform:translateX(0)}60%{transform:translateX(-6px)}75%{transform:translateX(6px)}100%{opacity:1;transform:translateX(-10px)}}

    @keyframes wordRight{0%{opacity:1;transform:translateX(110vw)}45%{opacity:1;transform:translateX(0)}60%{transform:translateX(6px)}75%{transform:translateX(-6px)}100%{opacity:1;transform:translateX(10px)}}

    @keyframes heartFall{0%{opacity:0;top:-40vh}30%{opacity:1}75%{top:calc(50% - clamp(16px,5vw,22px))}88%{top:calc(50% - clamp(16px,5vw,22px) - 8px)}100%{opacity:1;top:calc(50% - clamp(16px,5vw,22px))}}

    @keyframes subIn{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}

    @media (prefers-reduced-motion:reduce){

      #splash .bg{animation:none}

      #splash .left,#splash .right,#splash .heart,#splash .sub{animation:none;opacity:1;transform:none}

      #splash .left{transform:translateX(-10px)}

      #splash .right{transform:translateX(10px)}

      #splash .heart{top:calc(50% - clamp(16px,5vw,22px))}

    }

  `;



  const style = document.createElement('style');

  style.textContent = css;

  document.head.appendChild(style);



  const splash = document.createElement('div');

  splash.id = 'splash';

  splash.setAttribute('aria-hidden', 'true');

  splash.innerHTML = `

    <div class="bg"></div>

    <div class="row">

      <span class="w left">СУШИ</span>

      <span class="w right">LOVE</span>

    </div>

    <span class="heart">❤️</span>

    <div class="sub">сеть магазинов японской кухни</div>`;

  document.body.prepend(splash);



  const start = performance.now();

  const finish = () => {

    splash.classList.add('hide');

    setTimeout(() => splash.remove(), 700);

  };

  const total = reduce ? 800 : 2400;

  setTimeout(finish, Math.max(0, total - (performance.now() - start)));

})();
