async function loadProduct() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");

  if (!id) {
    document.getElementById("product-details").innerHTML =
      "<p>Product not found.</p>";
    return;
  }

  const res = await fetch("../assets/data.json");
  const json = await res.json();
  const data = json.data;

  const product = data.find(item => item.id == id);

  if (!product) {
    document.getElementById("product-details").innerHTML =
      "<p>Product not found.</p>";
    return;
  }

  const imagePath = product.imageUrl.startsWith("./")
    ? product.imageUrl.replace("./", "../")
    : product.imageUrl;

  document.getElementById("product-details").innerHTML = `
    <div class="product-details-wrapper">
      <div class="product-image-large">
        <img src="${imagePath}" alt="${product.name}">
      </div>

      <div class="product-info">
        <h1>${product.name}</h1>
        <p class="product-price">$${product.price}</p>
        <p>${product.description || "No description available."}</p>

        <button class="btn btn--primary add-to-cart" data-id="${product.id}">
          Add To Cart
        </button>

        <a href="catalog.html" class="btn btn--secondary">
          Back to Catalog
        </a>
      </div>
    </div>
  `;
}

document.addEventListener("DOMContentLoaded", loadProduct);
