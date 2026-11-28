// Фотографии для карточек меню: идентификаторы Unsplash.
const photos = {
  coffee: "photo-1510707577719-ae7c14805e3a",
  latte: "photo-1461023058943-07fcbe16d735",
  cap: "photo-1572442388796-11668a67e53d",
  flat: "photo-1534778101976-62847782c213",
  tea: "photo-1544787219-7f47ccb76574",
  cocoa: "photo-1542990253-0b8be5b5ed0d",
  croissant: "photo-1555507036-ab1f4038808a",
  cake: "photo-1533134242443-d4fd215305ad",
};

// Данные меню. Здесь можно менять товары, описания и цены.
const items = {
  coffee: [
    {
      name: "Капучино",
      price: "250 ₽",
      description: "Нежная молочная пена · 250 мл",
      photo: "cap",
      tag: "Любимый",
    },
    {
      name: "Латте",
      price: "280 ₽",
      description: "Мягкий, сливочный · 300 мл",
      photo: "latte",
      tag: "",
    },
    {
      name: "Флэт уайт",
      price: "270 ₽",
      description: "Больше кофе, меньше молока · 200 мл",
      photo: "flat",
      tag: "",
    },
    {
      name: "Американо",
      price: "190 ₽",
      description: "Чистый вкус зерна · 200 мл",
      photo: "coffee",
      tag: "",
    },
  ],
  drinks: [
    {
      name: "Чай",
      price: "220 ₽",
      description: "Чёрный, зелёный или травяной · 400 мл",
      photo: "tea",
      tag: "",
    },
    {
      name: "Какао",
      price: "290 ₽",
      description: "Шоколадное и согревающее · 300 мл",
      photo: "cocoa",
      tag: "Уют в чашке",
    },
  ],
  bakery: [
    {
      name: "Круассан",
      price: "210 ₽",
      description: "Слоёный, хрустящий, сливочный",
      photo: "croissant",
      tag: "К кофе",
    },
    {
      name: "Чизкейк",
      price: "320 ₽",
      description: "Нежный сливочный десерт",
      photo: "cake",
      tag: "",
    },
  ],
};

// Отображение меню и переключение категорий.
const panel = document.getElementById("menu-panel");
function showCategory(category) {
  panel.innerHTML = items[category]
    .map(
      ({ name, price, description, photo, tag }) =>
        `
          <article class="menu-card">
            <div class="menu-image">
              <img
                src="https://images.unsplash.com/${photos[photo]}?auto=format&fit=crop&w=650&q=80"
                alt="${name}"
                loading="lazy"
              >
              ${tag ? `<span class="tag">${tag}</span>` : ""}
            </div>
            <div class="item-title">
              <h3>${name}</h3>
              <span class="price">${price}</span>
            </div>
            <p>${description}</p>
          </article>
        `,
    )
    .join("");
  panel.setAttribute("aria-labelledby", "tab-" + category);
}
const tabs = [...document.querySelectorAll(".tab")];
function selectTab(tab) {
  tabs.forEach((item) => {
    item.setAttribute("aria-selected", String(item === tab));
    item.tabIndex = item === tab ? 0 : -1;
  });
  showCategory(tab.dataset.category);
}
tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => selectTab(tab));
  tab.addEventListener("keydown", (event) => {
    let next;
    if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
    if (event.key === "ArrowLeft")
      next = (index + tabs.length - 1) % tabs.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = tabs.length - 1;
    if (next !== undefined) {
      event.preventDefault();
      selectTab(tabs[next]);
      tabs[next].focus();
    }
  });
});
showCategory("coffee");
// Мобильная навигация.
const toggle = document.querySelector(".menu-toggle"),
  navigation = document.getElementById("navigation");
toggle.addEventListener("click", () => {
  const open = toggle.getAttribute("aria-expanded") !== "true";
  toggle.setAttribute("aria-expanded", String(open));
  navigation.classList.toggle("open", open);
});
navigation.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }),
);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navigation.classList.contains("open")) {
    navigation.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.focus();
  }
});
// Автоматическое обновление года в подвале.
document.getElementById("year").textContent = new Date().getFullYear();
