let catalogData = [];

// ================================
// LOAD CATALOG
// ================================
async function loadCatalog() {
  try {
    const res = await fetch("../assets/data.json");
    const json = await res.json();
    catalogData = json.data;

    renderCatalog(catalogData);
  } catch (err) {
    console.error("❌ Помилка при завантаженні JSON:", err);
  }
}

// ================================
// RENDER CATALOG
// ================================
function renderCatalog(data) {
  const grid = document.getElementById("catalog-grid");
  if (!grid) return;

  grid.innerHTML = "";

  data.forEach((item) => {
    const card = document.createElement("div");
    card.classList.add("catalog-card");
    card.dataset.id = item.id;

    const imagePath = item.imageUrl.startsWith("./")
      ? item.imageUrl.replace("./", "../")
      : item.imageUrl;

    const badge = item.salesStatus ? `<span class="badge">SALE</span>` : "";

    card.innerHTML = `
      ${badge}
      <img src="${imagePath}" alt="${item.name}">
      <h3>${item.name}</h3>
      <p class="price">$${item.price}</p>
      <button class="btn btn--primary add-to-cart" data-id="${item.id}">Add To Cart</button>
    `;

    grid.appendChild(card);
  });
}

// ================================
// SORTING
// ================================
function sortCatalog(option) {
  let sortedData = [...catalogData];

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
      sortedData = [...catalogData];
  }

  renderCatalog(sortedData);
  applyFilters();
}

// ================================
// NORMALIZE SIZE VALUES
// ================================
function normalizeSizes(value) {
  if (Array.isArray(value)) return value;

  if (typeof value === "string" && value.includes(",")) {
    return value.split(",").map((s) => s.trim());
  }

  if (value.includes("-")) {
    const [start, end] = value.split("-");
    const order = ["S", "M", "L", "XL"];
    const sIndex = order.indexOf(start);
    const eIndex = order.indexOf(end);
    return order.slice(sIndex, eIndex + 1);
  }

  return [value];
}

// ================================
// MAIN FILTER FUNCTION
// ================================
function applyFilters() {
  let filtered = [...catalogData];

  const category = document.getElementById("category-select")?.value;
  const color = document.getElementById("color-select")?.value;
  const size = document.getElementById("size-select")?.value;
  const search = document.getElementById("searchInput")?.value.toLowerCase();
  const sales = document.getElementById("salesStatus")?.checked;

  // CATEGORY
  if (category && category !== "default") {
    filtered = filtered.filter((item) => item.category === category);
  }

  // COLOR
  if (color && color !== "default") {
    filtered = filtered.filter((item) => item.color === color);
  }

  // SIZE
  if (size && size !== "default") {
    const selectedSizes = normalizeSizes(size);

    filtered = filtered.filter((item) => {
      const itemSizes = normalizeSizes(item.size);
      return itemSizes.some((s) => selectedSizes.includes(s));
    });
  }

  // SALES
  if (sales) {
    filtered = filtered.filter((item) => item.salesStatus === true);
  }

  // SEARCH
  if (search) {
    filtered = filtered.filter((item) =>
      item.name.toLowerCase().includes(search)
    );
  }

  renderCatalog(filtered);
}

// ================================
// RESET FILTERS
// ================================
function resetFilters() {
  document.getElementById("category-select").value = "default";
  document.getElementById("color-select").value = "default";
  document.getElementById("size-select").value = "default";
  document.getElementById("searchInput").value = "";
  document.getElementById("salesStatus").checked = false;

  renderCatalog(catalogData);
}

function toggleFiltersVisibility() {
  const panel = document.getElementById("filters-panel");
  const clearBtn = document.getElementById("clearFiltersBtn");
  const hideBtn = document.getElementById("hideFiltersBtn");

  panel.classList.toggle("hidden");

  if (panel.classList.contains("hidden")) {
    clearBtn.style.display = "none";
    hideBtn.textContent = "Show Filters";
  } 
  else {
    clearBtn.style.display = "inline-block";
    hideBtn.textContent = "Hide Filters";
  }
}



// ================================
// BEST SETS (RIGHT SIDEBAR)
// ================================
async function loadBestSets() {
  try {
    const res = await fetch("../assets/data.json");
    const json = await res.json();
    const data = json.data;

    const sets = data.filter((item) => item.category === "luggage sets");

    const randomSets = sets.sort(() => 0.5 - Math.random()).slice(0, 5);

    const container = document.getElementById("best-sets-list");
    container.innerHTML = "";

    randomSets.forEach((item) => {
      const card = document.createElement("div");
      card.classList.add("best-set-card");

      const imagePath = item.imageUrl.startsWith("./")
        ? item.imageUrl.replace("./", "../")
        : item.imageUrl;

      const stars =
        "★".repeat(Math.floor(item.rating)) +
        "☆".repeat(5 - Math.floor(item.rating));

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

// ================================
// CLICK ON PRODUCT CARD
// ================================
document.addEventListener("click", (e) => {
  const card = e.target.closest(".catalog-card");

  if (!card) return;
  if (e.target.classList.contains("add-to-cart")) return;

  const id = card.dataset.id;
  window.location.href = `product.html?id=${id}`;
});

// ================================
// CLICK HANDLER FOR CUSTOM DROPDOWN FILTERS
// ================================

// ================================
// INIT
// ================================
document.addEventListener("DOMContentLoaded", () => {
  loadCatalog();
  loadBestSets();

  const sortSelect = document.getElementById("sortSelect");
  const searchInput = document.getElementById("searchInput");
  const sizeSelect = document.getElementById("size-select");
  const colorSelect = document.getElementById("color-select");
  const categorySelect = document.getElementById("category-select");
  const salesCheckbox = document.getElementById("salesStatus");

  if (sortSelect) sortSelect.addEventListener("change", (e) => {
    sortCatalog(e.target.value);
  });

  if (searchInput) searchInput.addEventListener("input", applyFilters);
  if (sizeSelect) sizeSelect.addEventListener("change", applyFilters);
  if (colorSelect) colorSelect.addEventListener("change", applyFilters);
  if (categorySelect) categorySelect.addEventListener("change", applyFilters);
  if (salesCheckbox) salesCheckbox.addEventListener("change", applyFilters);

  const clearFiltersBtn = document.getElementById("clearFiltersBtn");
  const hideFiltersBtn = document.getElementById("hideFiltersBtn");

  if (clearFiltersBtn) {
    clearFiltersBtn.addEventListener("click", resetFilters);
  }

  if (hideFiltersBtn) {
    hideFiltersBtn.addEventListener("click", toggleFiltersVisibility);
  }
});

document.addEventListener("click", (e) => {
  const option = e.target.closest(".dropdown-item");
  if (!option) return;

  const filterType = option.dataset.filterType;  
  const value = option.dataset.value;           

  const select = document.getElementById(`${filterType}-select`);
  const toggle = document.querySelector(`#${filterType}-toggle`);

  if (select) {
    select.value = value; 
  }

  if (toggle) {
    toggle.textContent = option.textContent; 
  }

  applyFilters();
});
