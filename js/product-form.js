// product-form.js - add a new product or edit an old one

const form = document.getElementById("productForm");
const formTitle = document.getElementById("formTitle");
const formError = document.getElementById("formError");

// Only the Admin can use this page
const currentUser = getSession();
if (currentUser !== null && currentUser.role !== "admin") {
  window.location.href = "products.html";
}

// If the address has ?id=3, we are editing product number 3
const params = new URLSearchParams(window.location.search);
const editId = params.get("id");
let editing = null;

if (editId) {
  editing = getProductById(editId);
  if (editing) {
    formTitle.textContent = "Edit product";
    document.getElementById("productName").value = editing.name;
    document.getElementById("productCategory").value = editing.category;
    document.getElementById("productQuantity").value = editing.quantity;
    document.getElementById("productPrice").value = editing.price;
  }
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("productName").value.trim();
  const category = document.getElementById("productCategory").value.trim();
  const quantityText = document.getElementById("productQuantity").value;
  const priceText = document.getElementById("productPrice").value;
  const quantity = Number(quantityText);
  const price = Number(priceText);

  // Check the input and show a clear message
  if (name.length < 2) {
    formError.textContent = "Product name must have at least 2 letters.";
    return;
  }
  if (category.length < 2) {
    formError.textContent = "Category must have at least 2 letters.";
    return;
  }
  if (quantityText === "" || !Number.isInteger(quantity) || quantity < 0) {
    formError.textContent = "Quantity must be a whole number, 0 or more.";
    return;
  }
  if (priceText === "" || isNaN(price) || price < 0) {
    formError.textContent = "Price must be a number, 0 or more.";
    return;
  }

  const list = getProducts();

  if (editing) {
    // Change the old product
    const index = list.findIndex(function (p) {
      return p.id === editing.id;
    });
    list[index] = { id: editing.id, name: name, category: category, quantity: quantity, price: price };
  } else {
    // Make a new id (biggest id + 1)
    let newId = 1;
    list.forEach(function (p) {
      if (p.id >= newId) {
        newId = p.id + 1;
      }
    });
    list.push({ id: newId, name: name, category: category, quantity: quantity, price: price });
  }

  saveProducts(list);
  window.location.href = "products.html";
});
