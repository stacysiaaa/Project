/*
async function loadCatalog() {
  try {
    const res = await fetch("../assets/data.json");
    const json = await res.json(); // зчитуємо JSON
    const data = json.data; // дістаємо масив з поля "data"

    const grid = document.getElementById("catalog-grid");

    data.forEach(item => {
      const card = document.createElement("div");
      card.classList.add("catalog-card");

      // якщо зображення локальне, шлях треба відносно HTML
      const imagePath = item.imageUrl.startsWith("./")
        ? item.imageUrl.replace("./", "../")
        : item.imageUrl;

      // додаємо бейдж SALE, якщо товар на знижці
      const badge = item.salesStatus ? `<span class="badge">SALE</span>` : "";

      card.innerHTML = `
        ${badge}
        <img src="${imagePath}" alt="${item.name}">
        <h3>${item.name}</h3>
        <p class="price">$${item.price}</p>
        <button class="btn btn--primary">Add To Cart</button>
      `;

      grid.appendChild(card);
    });

  } catch (err) {
    console.error("Помилка при завантаженні JSON:", err);
  }
}

loadCatalog();


*/
/*

async function loadCatalog() {
  try {
    // 1️⃣ Завантажуємо JSON
    const res = await fetch("../assets/data.json");
    const json = await res.json();
    const data = json.data;

    // 2️⃣ Знаходимо контейнер для карток
    const grid = document.getElementById("catalog-grid");
    if (!grid) return;

    // 3️⃣ Очищаємо контейнер перед новим рендером (на випадок повторного виклику)
    grid.innerHTML = "";

    // 4️⃣ Рендеримо кожен елемент
    data.forEach((item) => {
      const card = document.createElement("div");
      card.classList.add("catalog-card");

      // 5️⃣ Виправляємо шлях до фото, якщо він починається з "./"
      const imagePath = item.imageUrl.startsWith("./")
        ? item.imageUrl.replace("./", "../")
        : item.imageUrl;

      // 6️⃣ Якщо товар на знижці — показуємо бейдж
      const badge = item.salesStatus ? `<span class="badge">SALE</span>` : "";

      // 7️⃣ Формуємо HTML картки
      card.innerHTML = `
        ${badge}
        <img src="${imagePath}" alt="${item.name}">
        <h3>${item.name}</h3>
        <p class="price">$${item.price}</p>
        <button class="btn btn--primary">Add To Cart</button>
      `;

      // 8️⃣ Додаємо картку у контейнер
      grid.appendChild(card);
    });

  } catch (err) {
    console.error("❌ Помилка при завантаженні каталогу:", err);
  }
}

// 9️⃣ Викликаємо функцію
loadCatalog();
*/

let catalogData = []; // сюди збережемо товари після завантаження

// 🧩 Основна функція завантаження
async function loadCatalog() {
  try {
    const res = await fetch("../assets/data.json");
    const json = await res.json();
    catalogData = json.data; // зберігаємо масив у глобальну змінну

    renderCatalog(catalogData); // первинний рендер
  } catch (err) {
    console.error("❌ Помилка при завантаженні JSON:", err);
  }
}

// 🧩 Функція рендеру карток
function renderCatalog(data) {
  const grid = document.getElementById("catalog-grid");
  if (!grid) return;

  grid.innerHTML = ""; // очищаємо контейнер

  data.forEach((item) => {
    const card = document.createElement("div");
    card.classList.add("catalog-card");

    const imagePath = item.imageUrl.startsWith("./")
      ? item.imageUrl.replace("./", "../")
      : item.imageUrl;

    const badge = item.salesStatus ? `<span class="badge">SALE</span>` : "";

    card.innerHTML = `
      ${badge}
      <img src="${imagePath}" alt="${item.name}">
      <h3>${item.name}</h3>
      <p class="price">$${item.price}</p>
      <button class="btn btn--primary">Add To Cart</button>
    `;

    grid.appendChild(card);
  });
}

// 🧩 Функція сортування
function sortCatalog(option) {
  let sortedData = [...catalogData]; // створюємо копію масиву

  switch (option) {
    case "price-asc":
      sortedData.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      sortedData.sort((a, b) => b.price - a.price);
      break;
    case "popularity":
      sortedData.sort((a, b) => b.popularity - a.popularity);
      break;
    case "rating":
      sortedData.sort((a, b) => b.rating - a.rating);
      break;
    default:
      // default — без змін
      sortedData = [...catalogData];
  }

  renderCatalog(sortedData);
}

// 🧩 Пошук (за назвою)
function searchCatalog(query) {
  const filtered = catalogData.filter((item) =>
    item.name.toLowerCase().includes(query.toLowerCase())
  );
  renderCatalog(filtered);
}

// 🧩 Події
document.addEventListener("DOMContentLoaded", () => {
  loadCatalog();

  // Сортування при зміні select
  const sortSelect = document.getElementById("sortSelect");
  if (sortSelect) {
    sortSelect.addEventListener("change", (e) => {
      sortCatalog(e.target.value);
    });
  }

  // Пошук
  const searchInput = document.getElementById("searchInput");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchCatalog(e.target.value);
    });
  }
});



async function loadBestSets() {
  try {
    const res = await fetch("../assets/data.json");
    const json = await res.json();
    const data = json.data;

    // відбираємо лише товари з категорії "luggage sets"
    const sets = data.filter(item => item.category === "luggage sets");

    // обираємо випадкові 5 (якщо менше — показати всі)
    const randomSets = sets.sort(() => 0.5 - Math.random()).slice(0, 5);

    const container = document.getElementById("best-sets-list");
    container.innerHTML = "";

    randomSets.forEach(item => {
      const card = document.createElement("div");
      card.classList.add("best-set-card");

      const imagePath = item.imageUrl.startsWith("./")
        ? item.imageUrl.replace("./", "../")
        : item.imageUrl;

      // зірочки рейтингу
      const stars = "★".repeat(Math.floor(item.rating)) + "☆".repeat(5 - Math.floor(item.rating));

      card.innerHTML = `
        <img src="${imagePath}" alt="${item.name}">
        <div class="info">
          <p>${item.name}</p>
          <div class="rating">${stars}</div>
          <span class="price">$${item.price}</span>
        </div>
      `;

      container.appendChild(card);
    });
  } catch (err) {
    console.error("Помилка при завантаженні наборів:", err);
  }
}

loadBestSets();
