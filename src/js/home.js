// 🌐 Універсальна функція для завантаження JSON
async function fetchData() {
  const response = await fetch('./assets/data.json');
  if (!response.ok) {
    throw new Error(`HTTP error! Status: ${response.status}`);
  }
  return response.json();
}

// 🧩 Рендер картки для Selected Products
function createProductCard(item) {
  const imageUrl = encodeURI(item.imageUrl?.trim() || '');
  const salesBadge = item.salesStatus ? '<div class="badge">Sale</div>' : '';

  return `
    <div class="product-card">
      ${salesBadge}
      <div class="product-image" style="background-image: url('${imageUrl}')"></div>
      <h3>${item.name}</h3>
      <p class="price">$${item.price}</p>
      <button class="btn btn--primary">Add To Cart</button>
    </div>
  `;
}

// 🧩 Рендер картки для New Products
function createNewProductCard(item) {
  const imageUrl = encodeURI(item.imageUrl?.trim() || '');
  const salesBadge = item.salesStatus ? '<div class="badge">Sale</div>' : '';

  return `
    <div class="new-product-card">
      ${salesBadge}
      <div class="new-product-image" style="background-image: url('${imageUrl}')"></div>
      <h3>${item.name}</h3>
      <p class="price">$${item.price}</p>
      <button class="btn btn--primary">View Product</button>
    </div>
  `;
}

// 🛍 Завантаження Selected Products
async function loadProducts() {
  try {
    const data = await fetchData();
    const selectedProducts = (data?.data || []).filter(product =>
      product.blocks?.includes('Selected Products')
    );

    const container = document.querySelector('.product-grid');
    if (!container) {
      console.warn('⚠️ Container ".product-grid" not found');
      return;
    }

    container.innerHTML =
      selectedProducts.length > 0
        ? selectedProducts.map(createProductCard).join('')
        : '<p>No products found.</p>';

    console.log(`✅ Rendered ${selectedProducts.length} selected products`);
  } catch (error) {
    console.error('❌ Error loading Selected Products:', error);
  }
}

// 🆕 Завантаження New Products Arrival
async function loadNewProducts() {
  try {
    const data = await fetchData();
    const newProducts = (data?.data || []).filter(product =>
      product.blocks?.includes('New Products Arrival')
    );

const container = document.querySelector('.new-products-grid');
    if (!container) {
      console.warn('⚠️ Container ".new-products-grid" not found');
      return;
    }

    container.innerHTML =
      newProducts.length > 0
        ? newProducts.map(createNewProductCard).join('')
        : '<p>No new products available.</p>';

    console.log(`✅ Rendered ${newProducts.length} new products`);
  } catch (error) {
    console.error('❌ Error loading New Products Arrival:', error);
  }
}

// 🚀 Запуск після завантаження DOM
document.addEventListener('DOMContentLoaded', () => {
  loadProducts();
  loadNewProducts();
});
