const orderSummary = document.getElementById("orderSummary");
const payForm      = document.getElementById("payForm");
const errorMsg     = document.getElementById("errorMsg");
const successMsg   = document.getElementById("successMsg");

function getCart() {
  const data = localStorage.getItem("cart");
  if (!data) return [];
  return JSON.parse(data);
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// --- Показать сводку заказа ---
function renderSummary() {
  const cart = getCart();

  if (cart.length === 0) {
    orderSummary.innerHTML = "<b>Корзина пуста</b>Добавьте товары перед оплатой.";
    return;
  }

  let total = 0;
  let lines = "";

  for (let i = 0; i < cart.length; i++) {
    total += cart[i].price;
    lines += cart[i].name + " — " + cart[i].price + " ₽<br>";
  }

  orderSummary.innerHTML = "<b>Ваш заказ:</b>" + lines + "<br><b>Итого: " + total + " ₽</b>";
}

// --- Проверка формы и оплата ---
payForm.onsubmit = function (event) {
  event.preventDefault();

  const fio     = document.getElementById("fio").value.trim();
  const phone   = document.getElementById("phone").value.trim();
  const address = document.getElementById("address").value.trim();
  const method  = document.getElementById("method").value;

  errorMsg.textContent = "";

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

  // Имитация оплаты: сохраняем заказ и очищаем корзину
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

  payForm.classList.add("hidden");
  successMsg.classList.remove("hidden");
};

renderSummary();