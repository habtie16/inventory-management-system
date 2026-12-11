// dashboard.js - shows the main numbers on the dashboard

const session = getSession();
const products = getProducts();

// Welcome message
if (session) {
  document.getElementById("welcome").textContent =
    "Welcome, " + session.username + " (" + session.role + ")";
}

// Products with low quantity
const lowItems = products.filter(function (p) {
  return p.quantity < LOW_STOCK_LEVEL;
});

// Total value = quantity x price for every product
const totalValue = products.reduce(function (sum, p) {
  return sum + p.quantity * p.price;
}, 0);

// Show the numbers
document.getElementById("totalProducts").textContent = products.length;
document.getElementById("lowStock").textContent = lowItems.length;
document.getElementById("totalValue").textContent = totalValue.toLocaleString();

// Show the low-stock list
const list = document.getElementById("lowStockList");
if (lowItems.length === 0) {
  const li = document.createElement("li");
  li.textContent = "No low-stock items.";
  list.appendChild(li);
} else {
  lowItems.forEach(function (p) {
    const li = document.createElement("li");
    li.textContent = p.name + " - only " + p.quantity + " left";
    list.appendChild(li);
  });
}
