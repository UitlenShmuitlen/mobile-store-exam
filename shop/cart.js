const cartList  = document.getElementById("cartList");
const cartTotal = document.getElementById("cartTotal");
const payBtn    = document.getElementById("payBtn");

function getCart() {
  const data = localStorage.getItem("cart");
  if (!data) return [];
  return JSON.parse(data);
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function renderCart() {
  const cart = getCart();
  cartList.innerHTML = "";

  if (cart.length === 0) {
    cartList.innerHTML = '<div class="empty">Корзина пуста</div>';
    cartTotal.textContent = "";
    payBtn.disabled = true;
    payBtn.style.opacity = "0.5";
    return;
  }

  payBtn.disabled = false;
  payBtn.style.opacity = "1";

  let total = 0;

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

document.getElementById("clearBtn").onclick = function () {
  saveCart([]);
  renderCart();
};

payBtn.onclick = function () {
  window.location.href = "pay.html";
};

renderCart();