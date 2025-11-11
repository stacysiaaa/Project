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

