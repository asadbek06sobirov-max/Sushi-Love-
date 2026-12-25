(function () {
  const host = 'https://' + 'i.ibb.co';
  const path = '/QFXL27sb/IMG-9341.jpg';
  const BG = host + path;

  const css = `
    #splash {
      position: fixed;
      inset: 0;
      z-index: 2147483647;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      background: #000;
      overflow: hidden;
      transition: opacity 0.6s ease, visibility 0.6s ease;
    }
    #splash.hide {
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
    }
    #splash .bg {
      position: absolute;
      inset: 0;
      background: radial-gradient(circle at center, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0.48) 100%),
                  url('${BG}') center/cover no-repeat;
      filter: saturate(1.15) contrast(1.05);
      transform: scale(1.08);
      animation: bgZoom 3s ease-out forwards;
    }
    #splash .center-box {
      position: relative;
      z-index: 2;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      padding: 0 12px;
    }
    #splash .row {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      white-space: nowrap;
      font-family: Inter, system-ui, -apple-system, sans-serif;
      font-weight: 900;
      font-size: clamp(28px, 8.5vw, 46px);
      letter-spacing: 1px;
      color: #ffffff;
      text-shadow: 0 4px 16px rgba(0,0,0,0.85), 0 0 30px rgba(0,0,0,0.6);
    }
    #splash .w.left {
      animation: clashLeft 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }
    #splash .w.right {
      animation: clashRight 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }
    #splash .heart {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 0;
      height: clamp(32px, 9.2vw, 50px);
      margin: 0;
      opacity: 0;
      overflow: visible;
      transform: translateY(-120px) scale(0.3);
      filter: drop-shadow(0 4px 14px rgba(0,0,0,0.75));
      animation: heartDrop 0.65s cubic-bezier(0.34, 1.56, 0.64, 1) 0.55s forwards;
    }
    #splash .heart svg {
      width: clamp(36px, 10.2vw, 56px);
      height: clamp(32px, 9.2vw, 50px);
      flex-shrink: 0;
      display: block;
    }
    #splash .sub {
      margin-top: 10px;
      font-family: Inter, system-ui, -apple-system, sans-serif;
      font-weight: 600;
      font-size: clamp(14px, 4vw, 17px);
      color: #ffffff;
      letter-spacing: 0.4px;
      text-shadow: 0 2px 12px rgba(0,0,0,0.9);
      opacity: 0;
      transform: translateY(10px);
      animation: subFade 0.6s ease 1.05s forwards;
    }
    @keyframes bgZoom {
      from { transform: scale(1.08); }
      to { transform: scale(1); }
    }
    @keyframes clashLeft {
      0% { transform: translateX(-140px); opacity: 0; }
      45% { transform: translateX(6px); opacity: 1; }
      65% { transform: translateX(-5px); }
      100% { transform: translateX(0); opacity: 1; }
    }
    @keyframes clashRight {
      0% { transform: translateX(140px); opacity: 0; }
      45% { transform: translateX(-6px); opacity: 1; }
      65% { transform: translateX(5px); }
      100% { transform: translateX(0); opacity: 1; }
    }
    @keyframes heartDrop {
      0% { width: 0; margin: 0; opacity: 0; transform: translateY(-120px) scale(0.3); }
      35% { width: clamp(36px, 10.2vw, 56px); margin: 0 8px; opacity: 1; }
      75% { width: clamp(36px, 10.2vw, 56px); margin: 0 8px; opacity: 1; transform: translateY(6px) scale(1.15); }
      100% { width: clamp(36px, 10.2vw, 56px); margin: 0 8px; opacity: 1; transform: translateY(0) scale(1); }
    }
    @keyframes subFade {
      to { opacity: 1; transform: translateY(0); }
    }
  `;

  const style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  const brandHeartSVG = '<svg viewBox="0 0 120 108"><defs><clipPath id="slHeartClip"><path d="M60 98 C56 95 10 64 10 34 C10 17 23 6 38 6 C48 6 56 12 60 20 C64 12 72 6 82 6 C97 6 110 17 110 34 C110 64 64 95 60 98 Z"/></clipPath></defs><path d="M60 103 C55 99 5 66 5 34 C5 14 20 1 38 1 C48 1 56 6 60 13 C64 6 72 1 82 1 C100 1 115 14 115 34 C115 66 65 99 60 103 Z" fill="#ffffff"/><g clip-path="url(#slHeartClip)"><rect width="120" height="108" fill="#D92929"/><path d="M2 28 Q 34 38, 66 20" stroke="#ffffff" stroke-width="5.5" stroke-linecap="round" fill="none"/><path d="M4 46 Q 48 56, 98 22" stroke="#ffffff" stroke-width="5.5" stroke-linecap="round" fill="none"/><path d="M16 64 Q 62 72, 114 34" stroke="#ffffff" stroke-width="5.5" stroke-linecap="round" fill="none"/><path d="M32 82 Q 74 86, 112 54" stroke="#ffffff" stroke-width="5.5" stroke-linecap="round" fill="none"/></g></svg>';

  const splash = document.createElement('div');
  splash.id = 'splash';
  splash.setAttribute('aria-hidden', 'true');
  splash.innerHTML = '<div class="bg"></div><div class="center-box"><div class="row"><span class="w left">СУШИ</span><span class="heart">' + brandHeartSVG + '</span><span class="w right">LOVE</span></div><div class="sub">сеть магазинов японской кухни</div></div>';
  document.body.prepend(splash);

  setTimeout(() => {
    splash.classList.add('hide');
    setTimeout(() => splash.remove(), 650);
  }, 2700);
})();
