// stock.js - stock in (items arrive) and stock out (items sold)

const stockForm = document.getElementById("stockForm");
const productSelect = document.getElementById("productSelect");
const movementType = document.getElementById("movementType");
const amountInput = document.getElementById("amount");
const stockMessage = document.getElementById("stockMessage");

// Put all products into the product list
function fillProducts() {
  const selected = productSelect.value;
  productSelect.innerHTML = '<option value="">Select product</option>';

  getProducts().forEach(function (p) {
    const option = document.createElement("option");
    option.value = p.id;
    option.textContent = p.name + " (in stock: " + p.quantity + ")";
    productSelect.appendChild(option);
  });

  productSelect.value = selected;
}

// Show a message (type is "error" or "success")
function showMessage(text, type) {
  stockMessage.textContent = text;
  stockMessage.className = type;
}

stockForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const id = productSelect.value;
  const type = movementType.value;
  const amountText = amountInput.value;
  const amount = Number(amountText);

  // Check the input
  if (id === "") {
    showMessage("Please select a product.", "error");
    return;
  }
  if (amountText === "" || !Number.isInteger(amount) || amount < 1) {
    showMessage("Amount must be a whole number, 1 or more.", "error");
    return;
  }

  const list = getProducts();
  const product = list.find(function (p) {
    return p.id === Number(id);
  });

  if (type === "out" && amount > product.quantity) {
    showMessage("Not enough stock. Available: " + product.quantity, "error");
    return;
  }

  // Change the quantity
  if (type === "in") {
    product.quantity = product.quantity + amount;
  } else {
    product.quantity = product.quantity - amount;
  }

  saveProducts(list);
  showMessage("Saved. New quantity of " + product.name + ": " + product.quantity, "success");
  amountInput.value = "";
  fillProducts();
});

fillProducts();
