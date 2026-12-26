'use strict';
const FREE_FROM = 1800, FEE = 99, R2 = 'https://i.ibb.co/';

const SETS = [
  ['ilya','Илья Муромец',1500,3199,'gFPRX6cw/IMG-9203','Крабовый альянс, Крем-рыба, Черная жемчужина гриль, Лазурный, Дар океана гриль, Золотой петушок гриль, Морская искра гриль',true],
  ['dobrynya','Добрыня Никитич',1100,2129,'1JMBfT1h/IMG-9205.jpg','Крабовый альянс, Филадельфия, Золотой петушок гриль, Розовый бриз гриль, Морская искра гриль'],
  ['alesha','Алёша Попович',720,1099,'Q3tFtfDR/IMG-9206.jpg','Лазурный, Дар океана гриль, Золотой петушок гриль'],
  ['svidanie','Первое свидание',980,2199,'LXSt6B52/IMG-9208','Филадельфия премиум, Креветка грин, Курочка гриль, Сэндвич калифорния'],
  ['feierverk','Сет «Фейерверк» + «Новогодний»',0,3299,'RpTrNdgR/IMG-9209','Филадельфия, Крабовый, Коралловый гриль, Дабл гриль, Калифорния гриль, хосомаки с огурцом. В подарок «Новогодний»: Сливочная мидия, Чикен лава, хосомаки с кальмаром гриль и с крабом гриль. Декабрь и январь, кроме 31 декабря'],
  ['novogodniy','Сет «Новогодний»',0,1119,'GQwVm944/IMG-9210','Сливочная мидия, Чикен лава, хосомаки с кальмаром гриль и с крабом'],
  ['ivan','Иван да Марья',2100,3499,'5h7dbLyh/IMG-9211','Филадельфия, Калифорния гриль, Чикен лава, Коралл, хосомаки лосось гриль, Калифорния смайл гриль, Смак гриль, Филадельфия гриль, Курочка гриль, хосомаки кальмар гриль',true],
  ['aristokrat','Аристократ',1130,1649,'S4BjR5sq/IMG-9212','Калифорния смайл гриль, Калифорния в кунжуте, Смак гриль, Безумец гриль, хосомаки с огурцом и с тамаго'],
  ['lyubimka','Любимка',1200,2699,'SwTQz6G8/IMG-9213','Черная жемчужина, Угорь спайси гриль, Филадельфия спайси, Креветка грин, Кальмар унаги гриль']
].map(([id,name,weight,price,img,text,hit]) => ({id,name,weight,price,img,text,hit,cat:'СЕТЫ'}));

const CATEGORIES = ['СЕТЫ','БЕНТО LOVE','ПРЕМИУМ СЕТЫ','РОЛЛЫ','СУШИ','ПИЦЦА','КОМБО','ВОК И ПОКЕ','ВЕГЕТАРИАНСКОЕ','ЗАКУСКИ','СУПЫ','СОУСЫ'];

const EXTRAS = [
  {id:'extra-set', name:'Набор топпингов', price:95},
  {id:'sauce-soy', name:'Соевый соус', price:40},
  {id:'ginger', name:'Имбирь', price:40},
  {id:'wasabi', name:'Васаби', price:40},
  {id:'sauce-cheese', name:'Сырный соус', price:90}
];
const ALL = [...SETS, ...EXTRAS];
const byId = id => ALL.find(p => p.id === id);

const $ = id => document.getElementById(id);
const tg = window.Telegram && window.Telegram.WebApp;
const inTg = !!tg && tg.platform !== 'unknown';
const money = n => n.toLocaleString('ru-RU') + ' ₽';
const haptic = () => { try { tg.HapticFeedback.impactOccurred('light'); } catch (e) {} };
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };

const cart = load('sl_cart', {});
const MAX_QTY = 30;
let lastRemoved = null;
let undoTimer = null;

function clearUndo() {
  clearTimeout(undoTimer);
  undoTimer = null;
  lastRemoved = null;
  const bar = $('undoBar');
  if (bar) bar.hidden = true;
}

function showUndo(id, qty) {
  const p = byId(id);
  if (!p) return;
  lastRemoved = { id, qty };
  let bar = $('undoBar');
  if (!bar) {
    bar = document.createElement('div');
    bar.id = 'undoBar';
    bar.className = 'undo-bar';
    $('cartSheet').prepend(bar);
  }
  bar.innerHTML = `<span>Удалили «${p.name}» (${qty} шт)</span><button type="button" id="undoBtn">Вернуть</button>`;
  bar.hidden = false;
  $('undoBtn').onclick = () => {
    if (!lastRemoved) return;
    cart[lastRemoved.id] = Math.min(MAX_QTY, (cart[lastRemoved.id] || 0) + lastRemoved.qty);
    save('sl_cart', cart);
    clearUndo();
    haptic();
    refresh();
  };
  clearTimeout(undoTimer);
  undoTimer = setTimeout(clearUndo, 4500);
}
Object.keys(cart).forEach(id => { if (!byId(id)) delete cart[id]; });
const favs = load('sl_fav', []);
let category = 'СЕТЫ', persons = 1, opened = null, detailId = null;

const isFav = id => favs.includes(id);
const count = () => Object.values(cart).reduce((a, b) => a + b, 0);
const sum = () => Object.entries(cart).reduce((t, [id, q]) => t + byId(id).price * q, 0);
const fee = () => sum() && sum() < FREE_FROM ? FEE : 0;

const PLACEHOLDER = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://w3.org" viewBox="0 0 400 400"><rect width="400" height="400" fill="#F8FAFC"/><circle cx="200" cy="200" r="88" fill="#1F2937"/><circle cx="200" cy="200" r="74" fill="#FFFFFF"/><circle cx="200" cy="200" r="34" fill="#F47B20"/><circle cx="188" cy="188" r="10" fill="#52BD48"/></svg>');


function photo(p) {
  const img = document.createElement('img');
  let step = 0;
  img.className = 'product__img';
  img.alt = p.name;
  img.loading = 'lazy';
  img.onerror = () => {
    step += 1;
    if (step === 1) img.src = R2 + p.img + '.jpg';
    else { img.onerror = null; img.src = PLACEHOLDER; }
  };
  img.src = 'images/' + p.id + '.jpg';
  return img;
}

function stepper(id) {
  const q = cart[id] || 0;
  const plusDisabled = q >= MAX_QTY ? ' disabled aria-disabled="true"' : '';
  return `<div class="stepper"><button type="button" data-act="-1" data-id="${id}" aria-label="Уменьшить">−</button><span>${q}</span><button type="button" data-act="1" data-id="${id}"${plusDisabled} aria-label="Увеличить">+</button></div>`;
}
const control = id => cart[id] ? stepper(id) : `<button type="button" class="add" data-act="1" data-id="${id}" aria-label="Добавить"></button>`;
const weight = p => p.weight ? p.weight + ' г.' : '';

function renderCategories() {
  $('categories').innerHTML = CATEGORIES
    .map(c => `<button type="button" class="chip ${c === category ? 'active' : ''}" data-cat="${c}">${c}</button>`).join('');
}

function renderSideMenu() {
  const icon = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 3v5M12 16v5"/></svg>';
  $('sideGrid').innerHTML = CATEGORIES.map(c => `<button type="button" class="side-menu__cat" data-cat="${c}" data-side="1"><span class="side-menu__icon">${icon}</span>${c}</button>`).join('');
}


function renderGrid() {
  const q = $('search').value.trim().toLowerCase().replace(/ё/g, 'е');
  const list = SETS.filter(p => q
    ? (p.name + ' ' + p.text).toLowerCase().replace(/ё/g, 'е').includes(q)
    : p.cat === category);
  $('grid').replaceChildren(...list.map(p => {
    const card = document.createElement('article');
    card.className = 'product';
    card.dataset.open = p.id;
    const heart = isFav(p.id)
      ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>'
      : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>';
    card.innerHTML = `${p.hit ? '<span class="hit">Хит</span>' : ''}<span class="fav" data-fav-toggle="${p.id}" aria-hidden="true">${heart}</span><div class="product__body"><h2 class="product__title">${p.name}</h2><p class="product__meta">${weight(p)}</p><div class="product__foot"><b class="product__price">${money(p.price)}</b><div data-control="${p.id}">${control(p.id)}</div></div></div>`;

    card.prepend(photo(p));
    return card;
  }));
  $('empty').hidden = list.length > 0;
}

function renderDetail() {
  const p = byId(detailId);
  const box = document.createElement('div');
  box.className = 'detail';
  box.innerHTML = `<h2 class="sheet__title">${p.name}</h2><b>${money(p.price)} · ${weight(p) || 'Сет'}</b><p>${p.text}</p><div data-control="${p.id}">${control(p.id)}</div>`;
  box.prepend(photo(p));
  $('productContent').replaceChildren(box);
}

function renderFav() {
  const list = SETS.filter(p => isFav(p.id));
  $('favItems').innerHTML = list.length
    ? list.map(p => `<div class="item"><div><b>${p.name}</b><small>${money(p.price)}</small></div><button type="button" class="fav-remove" data-fav-toggle="${p.id}" aria-label="Убрать">✕</button></div>`).join('')
    : '<p class="empty">Пока ничего не добавлено</p>';
}

function toggleFav(id) {
  const i = favs.indexOf(id);
  if (i >= 0) favs.splice(i, 1); else favs.push(id);
  save('sl_fav', favs);
  haptic();
  renderGrid();
  if (opened === 'favSheet') renderFav();
  updateButtons();
}

function renderCart() {
  const s = sum();
    $('extras').innerHTML = EXTRAS.filter(e => !e.isUpsell).map(
    const q = cart[e.id] || 0;
    const isSplit = e.id === 'extra-set';
    const cls = ['extra', q ? 'on' : '', isSplit ? 'extra--split' : ''].filter(Boolean).join(' ');
    const badge = isSplit ? '<i class="extra__split" aria-hidden="true">50/50</i>' : '';
    const btn = q
      ? `<div class="extra__stepper"><button type="button" data-act="-1" data-id="${e.id}" aria-label="Уменьшить">−</button><span>${q}</span><button type="button" data-act="1" data-id="${e.id}" aria-label="Увеличить">+</button></div>`
      : `<button type="button" class="extra__add" data-act="1" data-id="${e.id}">+${money(e.price)}</button>`;
    return `<div class="${cls}">${badge}<span class="extra__title">${e.name}</span>${btn}</div>`;
  }).join('');

  $('deliveryText').textContent = s >= FREE_FROM ? 'Доставка бесплатно 🎉' : `До бесплатной доставки ${money(FREE_FROM - s)}`;
  $('deliveryProgress').style.width = Math.min(100, s / FREE_FROM * 100) + '%';
  $('persons').textContent = persons;
  $('summary').innerHTML = `<span>Итого${fee() ? ' с доставкой ' + money(FEE) : ''}</span><span>${money(s + fee())}</span>`;
  $('submitBtn').disabled = !s;
}
  const upBox = $('upsellBox');
  if (upBox) {
    const need = FREE_FROM - s;
    const hasUpsell = !!cart['upsell-roll'];
    if (s > 0 && need > 0 && need <= 450 && !hasUpsell) {
      upBox.innerHTML = `<div class="upsell"><div class="upsell__info"><span class="upsell__tag">Выгодно</span><b class="upsell__title">Ролл «Калифорния гриль»</b><span class="upsell__sub">Добавьте за 249 ₽ — доставка станет ближе!</span></div><button type="button" class="upsell__btn" data-act="1" data-id="upsell-roll">+ 249 ₽</button></div>`;
    } else {
      upBox.innerHTML = '';
    }
  }


function setNavBadge(navName, val) {
  const btn = document.querySelector(`.bottom-nav button[data-nav="${navName}"]`);
  if (!btn) return;
  let b = btn.querySelector('.nav-badge');
  if (!val) { if (b) b.remove(); return; }
  if (!b) { b = document.createElement('span'); b.className = 'nav-badge'; btn.appendChild(b); }
  if (b.textContent !== String(val)) {
    b.textContent = val;
    b.style.animation = 'none';
    b.offsetHeight;
    b.style.animation = '';
  }
}

function updateButtons() {
  const n = count(), s = sum();
  $('cartCount').textContent = n;
  $('cartCountTop2').textContent = n;
  $('cartTotal').textContent = money(s);
    $('cartBar').hidden = !n || !!opened;
  setNavBadge('cart', n);
  setNavBadge('fav', favs.length);
  if ($('topPerkFill')) {
    const pct = Math.min(100, (s / FREE_FROM) * 100);
    $('topPerkFill').style.width = pct + '%';
    $('topPerkText').textContent = s >= FREE_FROM ? 'Бесплатная доставка активна 🎉' : 'До бесплатной доставки';
    $('topPerkLeft').textContent = s >= FREE_FROM ? '0 ₽' : 'ещё ' + money(FREE_FROM - s);
  }
  if (inTg) tg.MainButton.hide();
}

function refresh() {
  document.querySelectorAll('[data-control]').forEach(el => { el.innerHTML = control(el.dataset.control); });
  renderCart();
  updateButtons();
}

function change(id, delta) {
  const prev = cart[id] || 0;
    if (delta < 0 && prev === 1 && opened === 'cartSheet' && !EXTRAS.some(e => e.id === id)) {

    delete cart[id];
    save('sl_cart', cart);
    showUndo(id, 1);
    haptic();
    refresh();
    return;
  }
  const next = Math.min(MAX_QTY, Math.max(0, prev + delta));
  if (next === prev) return;
  if (next > 0) {
    cart[id] = next;
    if (lastRemoved && lastRemoved.id === id) clearUndo();
  } else {
    delete cart[id];
  }
  save('sl_cart', cart);
  haptic();
  refresh();
}

function closeSheets() {
  opened = null;
  document.querySelectorAll('.sheet').forEach(s => { s.classList.remove('open'); s.setAttribute('aria-hidden', 'true'); });
  $('sideMenu').classList.remove('open');
  document.body.classList.remove('menu-opened');
  $('overlay').hidden = true;
  document.body.style.overflow = '';
  updateButtons();
}

function openSheet(id) {
  closeSheets();
  opened = id;
  $(id).classList.add('open');
  $(id).setAttribute('aria-hidden', 'false');
  $(id).scrollTop = 0;
  $('overlay').hidden = false;
  document.body.style.overflow = 'hidden';
  haptic();
  updateButtons();
}

function openSideMenu(open) {
  if (open) {
    closeSheets();
    $('sideMenu').classList.add('open');
    $('sideMenu').setAttribute('aria-hidden', 'false');
    document.body.classList.add('menu-opened');
    $('overlay').hidden = false;
  } else {
    $('sideMenu').classList.remove('open');
    $('sideMenu').setAttribute('aria-hidden', 'true');
    document.body.classList.remove('menu-opened');
    $('overlay').hidden = true;
  }
}


function formatPhone(value) {
  let d = value.replace(/\D/g, '');
  if (value.startsWith('+7') || (d.length === 11 && /^[78]/.test(d))) d = d.slice(1);
  else if (d === '7' || d === '8') d = '';
  d = d.slice(0, 10);
  if (!d) return '';
  let out = '+7 (' + d.slice(0, 3);
  if (d.length > 3) out += ') ' + d.slice(3, 6);
  if (d.length > 6) out += '-' + d.slice(6, 8);
  if (d.length > 8) out += '-' + d.slice(8);
  return out;
}

function submitOrder(event) {
  event.preventDefault();
  const f = $('orderForm').elements;
  const phone = f.phone.value, address = f.address.value.trim();
  const error = text => { $('formError').textContent = text; };
  if (!sum()) return error('Добавьте хотя бы один сет');
  if (phone.replace(/\D/g, '').length !== 11) return error('Введите телефон полностью');
  if (address.length < 5) return error('Введите адрес доставки');
  error('');

    const user = (tg && tg.initDataUnsafe && tg.initDataUnsafe.user) || {};
  const order = {
    items: Object.entries(cart).map(([id, qty]) => ({ name: byId(id).name, qty, price: byId(id).price })),
    persons,
    delivery_fee: fee(),
    total: sum() + fee(),
    name: f.name.value.trim().slice(0, 60),
    username: user.username ? '@' + user.username : '',
    phone,
    address: address.slice(0, 200),
    delivery_time: f.timeMode.value === 'Ко времени' ? ('К ' + f.deliveryTime.value) : 'Как можно быстрее',
    payment: f.payment.value,
    comment: f.comment.value.trim()
  };
  save('sl_last_order', {
    items: { ...cart },
    persons,
    total: order.total,
    summary: order.items.map(i => `${i.name} ×${i.qty}`).join(', ')
  });
  const data = JSON.stringify(order);
  if (new TextEncoder().encode(data).length > 4096) return error('Слишком длинный заказ, сократите комментарий');

  haptic();
  if (inTg) {
    try { tg.sendData(data); tg.close(); }
    catch (e) { error('Откройте меню кнопкой под клавиатурой в боте'); }
    return;
  }
  console.log(data);
  Object.keys(cart).forEach(id => delete cart[id]);
  save('sl_cart', cart);
  closeSheets();
  refresh();
  $('successModal').hidden = false;
}

document.addEventListener('click', e => {
  const tog = e.target.closest('[data-fav-toggle]');
  if (tog) { e.stopPropagation(); return toggleFav(tog.dataset.favToggle); }
  const act = e.target.closest('[data-act]');
  if (act) return change(act.dataset.id, Number(act.dataset.act));
  const side = e.target.closest('[data-side]');
  if (side) { category = side.dataset.cat; $('search').value = ''; openSideMenu(false); renderCategories(); return renderGrid(); }
  const chip = e.target.closest('.chip');
  if (chip) { category = chip.dataset.cat; $('search').value = ''; haptic(); renderCategories(); return renderGrid(); }
  const nav = e.target.closest('[data-nav]');
  if (nav) {
    const to = nav.dataset.nav;
    if (to === 'cart') return openSheet('cartSheet');
    if (to === 'fav') { renderFav(); return openSheet('favSheet'); }
    if (to === 'profile') return openProfile();
    if (to === 'catalog') { closeSheets(); return window.scrollTo({ top: 0, behavior: 'smooth' }); }
    return;
  }
  if (e.target.closest('[data-close]') || e.target.id === 'overlay') { haptic(); return closeSheets(); }
  const card = e.target.closest('[data-open]');
  if (card && !e.target.closest('[data-control]')) { detailId = card.dataset.open; renderDetail(); openSheet('productSheet'); }
});

$('menuBtn').addEventListener('click', () => { haptic(); openSideMenu(true); });
$('sideClose').addEventListener('click', () => openSideMenu(false));
$('search').addEventListener('input', renderGrid);
$('cartBar').addEventListener('click', () => openSheet('cartSheet'));
$('successClose').addEventListener('click', () => { $('successModal').hidden = true; });
$('personsMinus').addEventListener('click', () => { persons = Math.max(1, persons - 1); haptic(); renderCart(); });
$('personsPlus').addEventListener('click', () => { persons = Math.min(20, persons + 1); haptic(); renderCart(); });
$('phone').addEventListener('input', e => { e.target.value = formatPhone(e.target.value); });
$('orderForm').addEventListener('submit', submitOrder);

const fields = $('orderForm').elements;
const saved = load('sl_user', {});
const tgUser = (tg && tg.initDataUnsafe && tg.initDataUnsafe.user) || {};
fields.name.value = saved.name || [tgUser.first_name, tgUser.last_name].filter(Boolean).join(' ');
fields.phone.value = saved.phone || '';
fields.address.value = saved.address || '';
$('orderForm').addEventListener('input', () => save('sl_user', {
  name: fields.name.value, phone: fields.phone.value, address: fields.address.value
}));

if (tg) {
  tg.ready();
  tg.expand();
  if (inTg) tg.MainButton.onClick(() => {
    if (opened === 'cartSheet') $('orderForm').requestSubmit();
    else openSheet('cartSheet');
  });
}

function openProfile() {
  const s = load('sl_user', {});
  const f = $('profileForm').elements;
  f.name.value = s.name || [tgUser.first_name, tgUser.last_name].filter(Boolean).join(' ');
  f.phone.value = s.phone || '';
  f.address.value = s.address || '';
  $('profileMsg').textContent = '';

  const last = load('sl_last_order', null);
  const box = $('lastOrderBox');
  if (box) {
    box.innerHTML = last
      ? `<div class="last-order"><div class="last-order__head"><b>Ваш прошлый заказ</b><span>${money(last.total)}</span></div><div class="last-order__list">${last.summary}</div><button type="button" class="last-order__btn" id="repeatOrderBtn">Повторить в 1 клик</button></div>`
      : '';
    if (last && $('repeatOrderBtn')) {
      $('repeatOrderBtn').onclick = () => {
        Object.keys(cart).forEach(k => delete cart[k]);
        Object.entries(last.items).forEach(([id, q]) => { if (byId(id)) cart[id] = q; });
        persons = last.persons || 1;
        save('sl_cart', cart);
        haptic();
        refresh();
        openSheet('cartSheet');
      };
    }
  }

  openSheet('profileSheet');
}

$('profileForm').elements.phone.addEventListener('input', e => {
  e.target.value = formatPhone(e.target.value);
});
$('profileForm').addEventListener('submit', e => {
  e.preventDefault();
  const f = $('profileForm').elements;
  const userData = { name: f.name.value.trim(), phone: f.phone.value, address: f.address.value.trim() };
  save('sl_user', userData);
  fields.name.value = userData.name;
  fields.phone.value = userData.phone;
  fields.address.value = userData.address;
  haptic();
  $('profileMsg').style.color = 'var(--green-dark)';
  $('profileMsg').textContent = 'Сохранено';
});

document.querySelectorAll('input[name="timeMode"]').forEach(r => {
  r.addEventListener('change', () => {
    $('deliveryTime').hidden = r.value !== 'Ко времени';
  });
});

renderCategories();
renderSideMenu();
renderGrid();
refresh();
