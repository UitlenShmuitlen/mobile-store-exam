// =====================================================
//  ЕДИНСТВЕННЫЙ БЛОК, КОТОРЫЙ МЕНЯЕШЬ ПОД БИЛЕТ
//  name    — название товара
//  price   — цена в рублях (число)
//  feature — характеристика по заданию билета
// =====================================================
const CATALOG = [
  { name: "Остров сокровищ",      price: 590, feature: "Тип переплёта: твёрдый" },
  { name: "Белый Клык",           price: 450, feature: "Тип переплёта: мягкий" },
  { name: "Дети капитана Гранта", price: 720, feature: "Тип переплёта: твёрдый" }
];
// =====================================================

let selectedIndex = null;
let openedIndex = null;

const catalogEl   = document.getElementById("catalog");
const cardEl      = document.getElementById("card");
const selectedBar = document.getElementById("selectedBar");
const cartCountEl = document.getElementById("cartCount");

// --- Корзина: читаем из localStorage (тема 26) ---
function getCart() {
  const data = localStorage.getItem("cart");
  if (!data) return [];
  return JSON.parse(data);
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function updateCartCount() {
  const cart = getCart();
  cartCountEl.textContent = cart.length;
}

// --- Вывод каталога ---
function renderCatalog() {
  catalogEl.innerHTML = "";

  for (let i = 0; i < CATALOG.length; i++) {
    const item = CATALOG[i];

    const div = document.createElement("div");
    div.className = "item";

    const nameSpan = document.createElement("span");
    nameSpan.className = "name";
    nameSpan.textContent = item.name;

    const priceSpan = document.createElement("span");
    priceSpan.className = "price";
    priceSpan.textContent = item.price + " ₽";

    div.appendChild(nameSpan);
    div.appendChild(priceSpan);

    div.onclick = function () {
      openCard(i);
    };

    catalogEl.appendChild(div);
  }
}

// --- Строка выбранного товара ---
function renderSelected() {
  if (selectedIndex === null) {
    selectedBar.textContent = "Товар не выбран";
  } else {
    const item = CATALOG[selectedIndex];
    selectedBar.innerHTML =
      "<b>Выбрано: " + item.name + "</b>" + item.price + " ₽";
  }
}

// --- Открыть карточку ---
function openCard(i) {
  openedIndex = i;
  const item = CATALOG[i];

  document.getElementById("cardName").textContent    = item.name;
  document.getElementById("cardPrice").textContent   = item.price + " ₽";
  document.getElementById("cardFeature").textContent = item.feature;

  catalogEl.classList.add("hidden");
  cardEl.style.display = "block";
}

// --- Вернуться в каталог ---
function backToCatalog() {
  cardEl.style.display = "none";
  catalogEl.classList.remove("hidden");
}

// --- Кнопка «Выбрать» ---
document.getElementById("selectBtn").onclick = function () {
  selectedIndex = openedIndex;
  renderSelected();
  backToCatalog();
};

// --- Кнопка «Купить» (добавляет товар в корзину) ---
document.getElementById("buyBtn").onclick = function () {
  const item = CATALOG[openedIndex];
  const cart = getCart();
  cart.push({ name: item.name, price: item.price });
  saveCart(cart);
  updateCartCount();
  backToCatalog();
};

// --- Кнопка «Назад» ---
document.getElementById("backBtn").onclick = backToCatalog;

// --- Запуск ---
renderCatalog();
renderSelected();
updateCartCount();