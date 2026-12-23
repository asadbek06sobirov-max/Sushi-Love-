```
:root{--bg:#0D0D0F;--card:#16161A;--line:rgba(255,255,255,.08);--red:#FF4D4D;--amber:#F59E0B;--text:#F5F5F7;--muted:#9A9AA3}
*{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent}
[hidden]{display:none!important}
html,body{overflow-x:hidden;background:var(--bg);color:var(--text)}
body{font:15px/1.4 Inter,system-ui,sans-serif}
button,input,textarea{font:inherit;color:inherit}
button{cursor:pointer;border:0;background:none}
h1,h2,h3{font-family:Unbounded,Inter,sans-serif}
h3{font-size:14px;margin:22px 0 10px}
.app{max-width:520px;margin:0 auto;padding-bottom:calc(96px + env(safe-area-inset-bottom))}
.glass{background:rgba(13,13,15,.75);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px)}
.header{padding:calc(14px + env(safe-area-inset-top)) 16px 10px}
.header__row{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px}
.logo{font-size:21px}.logo span{color:var(--red)}
.badge{font-size:12px;color:var(--amber);border:1px solid var(--line);border-radius:99px;padding:6px 10px}
.search,form input,form textarea{width:100%;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:13px 14px;font-size:16px;outline:none}
.search:focus,form input:focus,form textarea:focus{border-color:var(--red)}
.categories{position:sticky;top:0;z-index:5;display:flex;gap:8px;overflow-x:auto;padding:10px 16px;scrollbar-width:none;border-bottom:1px solid var(--line)}
.categories::-webkit-scrollbar{display:none}
.chip{flex:none;padding:9px 15px;border-radius:99px;background:var(--card);border:1px solid var(--line);font-weight:500}
.chip.active{background:var(--red);border-color:var(--red)}
.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;padding:16px}
.product{position:relative;display:flex;flex-direction:column;background:var(--card);border:1px solid var(--line);border-radius:20px;padding:6px;cursor:pointer;transition:transform .15s}
.product:active{transform:scale(.97)}
.product__img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:16px;background:#222228}
.product__body{display:flex;flex-direction:column;flex:1;padding:8px 6px 4px}
.product__title{font-size:13px;font-weight:600;line-height:1.3}
.product__meta{font-size:12px;color:var(--muted);margin:3px 0 10px}
.product__foot{margin-top:auto}
.product__price{display:block;font-size:17px;font-weight:700;margin-bottom:8px}
.hit{position:absolute;top:12px;left:12px;background:var(--red);font-size:11px;font-weight:700;border-radius:99px;padding:3px 9px}
.add{width:100%;height:38px;border-radius:12px;background:rgba(255,77,77,.14);color:var(--red);font-weight:600}
.stepper{display:flex;align-items:center;justify-content:space-between;gap:8px;min-width:104px;height:38px;border-radius:12px;background:var(--red);padding:0 4px;font-weight:700}
.stepper button{width:32px;height:32px;font-size:20px}
.empty{text-align:center;color:var(--muted);padding:40px}
.cartbar,.btn{width:100%;border-radius:16px;background:var(--red);font-weight:700;padding:16px}
.cartbar{position:fixed;z-index:8;left:50%;transform:translateX(-50%);bottom:calc(12px + env(safe-area-inset-bottom));width:calc(100% - 32px);max-width:488px;display:flex;justify-content:space-between;box-shadow:0 10px 30px rgba(255,77,77,.35)}
.btn:disabled{opacity:.5}
.overlay{position:fixed;inset:0;z-index:10;background:rgba(0,0,0,.6)}
.sheet{position:fixed;z-index:11;left:0;right:0;bottom:0;max-width:520px;margin:0 auto;max-height:92vh;overflow-y:auto;overscroll-behavior:contain;background:var(--bg);border:1px solid var(--line);border-radius:24px 24px 0 0;padding:20px 16px calc(24px + env(safe-area-inset-bottom));transform:translateY(105%);visibility:hidden;transition:transform .3s ease,visibility .3s}
.sheet.open{transform:none;visibility:visible}
.sheet__close{position:sticky;top:0;float:right;z-index:2;width:34px;height:34px;border-radius:50%;background:#2a2a31}
.sheet__title{font-size:18px;margin-bottom:16px}
.detail img{clear:both;display:block;width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:18px;margin:44px 0 14px}
.detail p{color:var(--muted);margin:8px 0 16px}
.card,.delivery,.item{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:12px}
.delivery{clear:both;margin-bottom:12px;font-size:13px}
.progress{height:6px;border-radius:9px;background:#2a2a31;margin-top:8px;overflow:hidden}
.progress i{display:block;height:100%;width:0;background:var(--amber);transition:width .3s}
.row,.item{display:flex;align-items:center;justify-content:space-between;gap:10px}
.item{margin-bottom:8px}
small{display:block;color:var(--muted);font-size:12px}
.extras{display:flex;gap:8px;overflow-x:auto}
.extra{flex:none;width:130px;text-align:left;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:10px}
.extra b{display:block;color:var(--red);margin-top:6px}
form input,form textarea{margin-bottom:8px;resize:none}
.segmented{display:flex;gap:4px;background:var(--card);border-radius:14px;padding:4px;margin-bottom:8px}
.segmented label{flex:1}.segmented input{position:absolute;opacity:0;width:1px}
.segmented span{display:block;text-align:center;padding:10px 4px;border-radius:11px;font-size:13px}
.segmented input:checked+span{background:var(--red);font-weight:600}
.error{color:var(--red);font-size:13px;min-height:18px}
.summary{display:flex;justify-content:space-between;font-weight:700;font-size:17px;margin:6px 0 12px}
.modal{position:fixed;inset:0;z-index:20;display:flex;align-items:center;justify-content:center;padding:24px;background:rgba(0,0,0,.75)}
.modal__box{width:100%;max-width:340px;text-align:center;background:var(--card);border:1px solid var(--line);border-radius:24px;padding:28px 20px}
.modal__box p{color:var(--muted);margin:8px 0 20px}
.modal__icon{width:64px;height:64px;margin:0 auto 14px;border-radius:50%;background:var(--red);font-size:32px;line-height:64px}

```
