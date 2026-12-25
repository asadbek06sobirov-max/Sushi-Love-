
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
].map(([id,name,weight,price,img,text,hit]) => ({id,name,weight,price,img,text,hit,cat:'Сеты'}));

const EXTRAS = [
  {id:'sauce-cheese', name:'Соус Сырный', price:90},
  {id:'sauce-garlic', name:'Соус Чесночный', price:90}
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
Object.keys(cart).forEach(id => { if (!byId(id)) delete cart[id]; });
let category = 'Сеты', persons = 1, opened = null, detailId = null;

const count = () => Object.values(cart).reduce((a, b) => a + b, 0);
const sum = () => Object.entries(cart).reduce((t, [id, q]) => t + byId(id).price * q, 0);
const fee = () => sum() && sum() < FREE_FROM ? FEE : 0;

const PLACEHOLDER = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="#222228"/><text x="200" y="175" font-size="80" text-anchor="middle">🍣</text></svg>');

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

const stepper = id => `<div class="stepper"><button type="button" data-act="-1" data-id="${id}">−</button><span>${cart[id]}</span><button type="button" data-act="1" data-id="${id}">+</button></div>`;
const control = id => cart[id] ? stepper(id) : `<button type="button" class="add" data-act="1" data-id="${id}">+ Добавить</button>`;
const weight = p => p.weight ? p.weight + ' г' : 'Сет';

function renderCategories() {
  $('categories').innerHTML = [...new Set(SETS.map(p => p.cat))]
    .map(c => `<button type="button" class="chip ${c === category ? 'active' : ''}" data-cat="${c}">${c}</button>`).join('');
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
    card.innerHTML = `${p.hit ? '<span class="hit">Хит</span>' : ''}<div class="product__body"><h2 class="product__title">${p.name}</h2><p class="product__meta">${weight(p)}</p><div class="product__foot"><b class="product__price">${money(p.price)}</b><div data-control="${p.id}">${control(p.id)}</div></div></div>`;
    card.prepend(photo(p));
    return card;
  }));
  $('empty').hidden = list.length > 0;
}

function renderDetail() {
  const p = byId(detailId);
  const box = document.createElement('div');
  box.className = 'detail';
  box.innerHTML = `<h2 class="sheet__title">${p.name}</h2><b>${money(p.price)} · ${weight(p)}</b><p>${p.text}</p><div data-control="${p.id}">${control(p.id)}</div>`;
  box.prepend(photo(p));
  $('productContent').replaceChildren(box);
}

function renderCart() {
  const s = sum();
  $('cartItems').innerHTML = Object.entries(cart).map(([id, q]) => {
    const p = byId(id);
    return `<div class="item"><div><b>${p.name}</b><small>${money(p.price * q)}</small></div>${stepper(id)}</div>`;
  }).join('') || '<p class="empty">Корзина пуста</p>';
  $('extras').innerHTML = EXTRAS.map(e => `<button type="button" class="extra" data-act="1" data-id="${e.id}">${e.name}<b>+ ${money(e.price)}</b></button>`).join('');
  $('deliveryText').textContent = s >= FREE_FROM ? 'Доставка бесплатно 🎉' : `До бесплатной доставки ${money(FREE_FROM - s)}`;
  $('deliveryProgress').style.width = Math.min(100, s / FREE_FROM * 100) + '%';
  $('persons').textContent = persons;
  $('summary').innerHTML = `<span>Итого${fee() ? ' с доставкой ' + money(FEE) : ''}</span><span>${money(s + fee())}</span>`;
  $('submitBtn').disabled = !s;
}

function updateButtons() {
  const n = count();
  $('cartCount').textContent = n;
  $('cartTotal').textContent = money(sum());
  $('cartBar').hidden = inTg || !n || !!opened;
  if (!inTg) return;
  const inCart = opened === 'cartSheet';
  tg.MainButton.setParams({
    text: inCart ? `Заказать · ${money(sum() + fee())}` : `Корзина · ${n} · ${money(sum())}`,
    color: '#FF4D4D',
    text_color: '#FFFFFF'
  });
  if (n && opened !== 'productSheet') tg.MainButton.show(); else tg.MainButton.hide();
}

function refresh() {
  document.querySelectorAll('[data-control]').forEach(el => { el.innerHTML = control(el.dataset.control); });
  renderCart();
  updateButtons();
}

function change(id, delta) {
  const q = Math.min(30, (cart[id] || 0) + delta);
  if (q > 0) cart[id] = q; else delete cart[id];
  save('sl_cart', cart);
  haptic();
  refresh();
}

function closeSheets() {
  opened = null;
  document.querySelectorAll('.sheet').forEach(s => { s.classList.remove('open'); s.setAttribute('aria-hidden', 'true'); });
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
    payment: f.payment.value,
    comment: f.comment.value.trim()
  };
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
  const act = e.target.closest('[data-act]');
  if (act) return change(act.dataset.id, Number(act.dataset.act));
  const chip = e.target.closest('[data-cat]');
  if (chip) { category = chip.dataset.cat; $('search').value = ''; haptic(); renderCategories(); return renderGrid(); }
  if (e.target.closest('[data-close]') || e.target.id === 'overlay') { haptic(); return closeSheets(); }
  const card = e.target.closest('[data-open]');
  if (card) { detailId = card.dataset.open; renderDetail(); openSheet('productSheet'); }
});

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

renderCategories();
renderGrid();
refresh();


