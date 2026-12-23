// product-details.js - shows the full information of one product

const detailsMessage = document.getElementById("detailsMessage");
const detailsList = document.getElementById("detailsList");

// The address looks like product-details.html?id=3
const params = new URLSearchParams(window.location.search);
const product = getProductById(params.get("id"));

if (!product) {
  detailsMessage.textContent = "Product not found.";
  detailsList.style.display = "none";
} else {
  document.getElementById("detName").textContent = product.name;
  document.getElementById("detCategory").textContent = product.category;
  document.getElementById("detQuantity").textContent = product.quantity;
  document.getElementById("detPrice").textContent = product.price;
  document.getElementById("detValue").textContent =
    (product.quantity * product.price).toLocaleString();
  document.getElementById("detStatus").textContent =
    product.quantity < LOW_STOCK_LEVEL ? "Low stock" : "In stock";
}
