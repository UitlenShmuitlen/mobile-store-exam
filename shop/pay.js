// Находим блок сводки заказа, форму, блок ошибки и сообщение об успехе
const orderSummary = document.getElementById("orderSummary");
const payForm      = document.getElementById("payForm");
const errorMsg     = document.getElementById("errorMsg");
const successMsg   = document.getElementById("successMsg");

// Читаем корзину из localStorage (из JSON-строки в массив)
function getCart() {
  const data = localStorage.getItem("cart");
  if (!data) return [];
  return JSON.parse(data);
}

// Сохраняем корзину в localStorage (из массива в JSON-строку)
function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// Выводим состав заказа и итоговую сумму перед формой оплаты
function renderSummary() {
  const cart = getCart();

  if (cart.length === 0) {
    orderSummary.innerHTML = "<b>Корзина пуста</b> Добавьте товары перед оплатой.";
    return;
  }

  let total = 0;
  let lines = "";

  // Собираем список всех товаров и считаем итоговую стоимость
  for (let i = 0; i < cart.length; i++) {
    total += cart[i].price;
    lines += cart[i].name + " — " + cart[i].price + " ₽<br>";
  }

  orderSummary.innerHTML = "<b>Ваш заказ:</b> " + lines + "<br><b>Итого: " + total + " ₽</b>";
}

// Обработка отправки формы оплаты
payForm.onsubmit = function (event) {
  event.preventDefault(); // отменяем стандартную перезагрузку страницы при отправке

  // Считываем значения полей и убираем лишние пробелы по краям через trim()
  const fio     = document.getElementById("fio").value.trim();
  const phone   = document.getElementById("phone").value.trim();
  const address = document.getElementById("address").value.trim();
  const method  = document.getElementById("method").value;

  errorMsg.textContent = "";

  // Проверяем корректность заполнения полей по длине строки
  if (fio.length < 3) {
    errorMsg.textContent = "Введите ФИО (минимум 3 символа).";
    return;
  }

  if (phone.length < 6) {
    errorMsg.textContent = "Введите корректный телефон.";
    return;
  }

  if (address.length < 5) {
    errorMsg.textContent = "Введите адрес доставки.";
    return;
  }

  const cart = getCart();

  if (cart.length === 0) {
    errorMsg.textContent = "Корзина пуста — нечего оплачивать.";
    return;
  }

  // Формируем объект заказа, сохраняем его в localStorage и очищаем корзину
  const order = {
    fio: fio,
    phone: phone,
    address: address,
    method: method,
    items: cart,
    date: new Date().toLocaleString("ru-RU")
  };

  localStorage.setItem("lastOrder", JSON.stringify(order));
  saveCart([]);

  // Прячем форму и показываем сообщение об успешной оплате
  payForm.classList.add("hidden");
  successMsg.classList.remove("hidden");
};

// Показываем сводку заказа при открытии страницы
renderSummary();