// Массив из 3 товаров текущего билета: название, цена и обязательная характеристика
const CATALOG = [
  { name: "Остров сокровищ",      price: 590, feature: "Тип переплёта: твёрдый" },
  { name: "Белый Клык",           price: 450, feature: "Тип переплёта: мягкий" },
  { name: "Дети капитана Гранта", price: 720, feature: "Тип переплёта: твёрдый" }
];

// Две переменные для запоминания состояния:
// selectedIndex — номер товара, который подтвердили кнопкой «Выбрать»
// openedIndex   — номер товара, карточку которого открыли посмотреть прямо сейчас
let selectedIndex = null;
let openedIndex = null;

// Находим основные блоки страницы в DOM-дереве
const catalogEl   = document.getElementById("catalog");
const cardEl      = document.getElementById("card");
const selectedBar = document.getElementById("selectedBar");
const cartCountEl = document.getElementById("cartCount");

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

// Обновляем счётчик количества товаров на кнопке корзины
function updateCartCount() {
  const cart = getCart();
  cartCountEl.textContent = cart.length;
}

// Отрисовка списка из 3 товаров в каталоге
function renderCatalog() {
  catalogEl.innerHTML = ""; // очищаем список перед перерисовкой

  // Цикл проходит по всем объектам массива CATALOG и создаёт карточки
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

    // По нажатию на карточку открываем подробности товара под номером i
    div.onclick = function () {
      openCard(i);
    };

    catalogEl.appendChild(div);
  }
}

// Обновляем верхнюю плашку с последним выбранным товаром
function renderSelected() {
  if (selectedIndex === null) {
    selectedBar.textContent = "Товар не выбран";
  } else {
    // Берём объект по сохранённому индексу и выводим название с ценой
    const item = CATALOG[selectedIndex];
    selectedBar.innerHTML =
      "<b>Выбрано: " + item.name + "</b> " + item.price + " ₽";
  }
}

// Открываем экран карточки выбранного товара i
function openCard(i) {
  openedIndex = i; // запоминаем, какую карточку открыли
  const item = CATALOG[i];

  document.getElementById("cardName").textContent    = item.name;
  document.getElementById("cardPrice").textContent   = item.price + " ₽";
  document.getElementById("cardFeature").textContent = item.feature;

  // Прячем каталог и показываем карточку товара
  catalogEl.classList.add("hidden");
  cardEl.style.display = "block";
}

// Возвращаемся из карточки обратно в каталог
function backToCatalog() {
  cardEl.style.display = "none";
  catalogEl.classList.remove("hidden");
}

// Кнопка «Выбрать»: перезаписываем последний выбор (новый заменяет прежний)
document.getElementById("selectBtn").onclick = function () {
  selectedIndex = openedIndex;
  renderSelected();
  backToCatalog();
};

// Кнопка «Добавить в корзину»: добавляем объект товара в массив корзины
document.getElementById("buyBtn").onclick = function () {
  const item = CATALOG[openedIndex];
  const cart = getCart();
  cart.push({ name: item.name, price: item.price });
  saveCart(cart);
  updateCartCount();
  backToCatalog();
};

// Кнопка «Назад в каталог» (возврат без изменения выбора)
document.getElementById("backBtn").onclick = backToCatalog;

// Начальный запуск функций при открытии страницы
renderCatalog();
renderSelected();
updateCartCount();