```
<!doctype html>
<html lang="ru">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, viewport-fit=cover">
  <meta name="theme-color" content="#0D0D0F">
  <title>Sushi Love</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Unbounded:wght@600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css">
  <script src="https://telegram.org/js/telegram-web-app.js"></script>
</head>
<body>
  <div class="app">
    <header class="header glass">
      <div class="header__row">
        <h1 class="logo">Sushi <span>Love</span></h1>
        <span class="badge">🛵 ~45 мин</span>
      </div>
      <input class="search" id="search" type="search" placeholder="Поиск по меню" autocomplete="off">
    </header>

    <nav class="categories glass" id="categories"></nav>

    <main>
      <div class="grid" id="grid"></div>
      <p class="empty" id="empty" hidden>Ничего не нашлось</p>
    </main>

    <button class="cartbar" id="cartBar" type="button" hidden>
      <span>Корзина · <b id="cartCount">0</b></span>
      <b id="cartTotal">0 ₽</b>
    </button>
  </div>

  <div class="overlay" id="overlay" hidden></div>

  <section class="sheet" id="productSheet" aria-hidden="true">
    <button class="sheet__close" type="button" data-close aria-label="Закрыть">✕</button>
    <div id="productContent"></div>
  </section>

  <section class="sheet" id="cartSheet" aria-hidden="true">
    <button class="sheet__close" type="button" data-close aria-label="Закрыть">✕</button>
    <h2 class="sheet__title">Ваш заказ</h2>

    <div class="delivery">
      <p id="deliveryText"></p>
      <div class="progress"><i id="deliveryProgress"></i></div>
    </div>

    <div id="cartItems"></div>

    <div class="row card">
      <div>
        <b>Приборы</b>
        <small>Палочки, соус, имбирь, васаби</small>
      </div>
      <div class="stepper">
        <button type="button" id="personsMinus">−</button>
        <span id="persons">1</span>
        <button type="button" id="personsPlus">+</button>
      </div>
    </div>

    <h3>Добавить к заказу</h3>
    <div class="extras" id="extras"></div>

    <form id="orderForm" novalidate>
      <h3>Доставка</h3>
      <input name="name" placeholder="Ваше имя" autocomplete="name">
      <input name="phone" id="phone" type="tel" inputmode="tel" placeholder="+7 (___) ___-__-__" autocomplete="tel" required>
      <input name="address" placeholder="Улица, дом, подъезд, квартира" autocomplete="street-address" required>

      <div class="segmented">
        <label><input type="radio" name="payment" value="Картой курьеру" checked><span>Картой</span></label>
        <label><input type="radio" name="payment" value="Наличными"><span>Наличными</span></label>
        <label><input type="radio" name="payment" value="Перевод"><span>Перевод</span></label>
      </div>

      <textarea name="comment" rows="2" maxlength="300" placeholder="Комментарий к заказу"></textarea>

      <p class="error" id="formError" role="alert"></p>
      <div class="summary" id="summary"></div>
      <button class="btn" id="submitBtn" type="submit">Заказать</button>
    </form>
  </section>

  <div class="modal" id="successModal" hidden>
    <div class="modal__box">
      <div class="modal__icon">✓</div>
      <h2>Заказ принят!</h2>
      <p>Ожидайте ответ администратора</p>
      <button class="btn" type="button" id="successClose">Хорошо</button>
    </div>
  </div>

  <script src="script.js"></script>
</body>
</html>

```
