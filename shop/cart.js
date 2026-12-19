// Находим элементы списка товаров, итоговой суммы и кнопки оплаты
const cartList  = document.getElementById("cartList");
const cartTotal = document.getElementById("cartTotal");
const payBtn    = document.getElementById("payBtn");

// Читаем корзину из localStorage и переводим из JSON-строки обратно в массив
function getCart() {
  const data = localStorage.getItem("cart");
  if (!data) return [];
  return JSON.parse(data);
}

// Сохраняем массив корзины в localStorage в виде JSON-строки
function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// Отрисовка списка товаров в корзине и подсчёт общей суммы
function renderCart() {
  const cart = getCart();
  cartList.innerHTML = "";

  // Если корзина пуста — выводим сообщение и блокируем кнопку «Оплатить»
  if (cart.length === 0) {
    cartList.innerHTML = '<div class="empty">Корзина пуста</div>';
    cartTotal.textContent = "";
    payBtn.disabled = true;
    payBtn.style.opacity = "0.5";
    return;
  }

  payBtn.disabled = false;
  payBtn.style.opacity = "1";

  let total = 0; // переменная для накопления общей суммы заказа

  // Цикл выводит каждый товар из корзины и прибавляет его цену к total
  for (let i = 0; i < cart.length; i++) {
    const item = cart[i];
    total += item.price;

    const div = document.createElement("div");
    div.className = "cart-item";

    const nameSpan = document.createElement("span");
    nameSpan.className = "name";
    nameSpan.textContent = item.name;

    const priceSpan = document.createElement("span");
    priceSpan.className = "price";
    priceSpan.textContent = item.price + " ₽";

    div.appendChild(nameSpan);
    div.appendChild(priceSpan);
    cartList.appendChild(div);
  }

  cartTotal.textContent = "Итого: " + total + " ₽";
}

// Кнопка «Очистить корзину»: записываем пустой массив и перерисовываем экран
document.getElementById("clearBtn").onclick = function () {
  saveCart([]);
  renderCart();
};

// Кнопка «Оплатить»: переходим на страницу оформления заказа
payBtn.onclick = function () {
  window.location.href = "pay.html";
};

// Запускаем отрисовку корзины при открытии страницы
renderCart();