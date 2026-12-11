// storage.js - saves and reads data in the browser (localStorage)

const KEY_PRODUCTS = "ims_products";
const KEY_SESSION = "ims_session";
const LOW_STOCK_LEVEL = 5; // below this quantity, show a warning

// Demo accounts (for the prototype only)
const DEMO_USERS = [
  { username: "admin", password: "admin123", role: "admin" },
  { username: "keeper", password: "keeper123", role: "keeper" }
];

// ----- Products -----
function getProducts() {
  const data = localStorage.getItem(KEY_PRODUCTS);
  if (data === null) {
    // First time: start with some sample products
    const sample = [
      { id: 1, name: "Sugar 1kg", category: "Food", quantity: 40, price: 90 },
      { id: 2, name: "Cooking Oil 1L", category: "Food", quantity: 3, price: 180 },
      { id: 3, name: "Notebook", category: "Stationery", quantity: 25, price: 35 },
      { id: 4, name: "Pen (blue)", category: "Stationery", quantity: 4, price: 10 }
    ];
    saveProducts(sample);
    return sample;
  }
  return JSON.parse(data);
}

function saveProducts(list) {
  localStorage.setItem(KEY_PRODUCTS, JSON.stringify(list));
}

function getProductById(id) {
  return getProducts().find(function (p) {
    return p.id === Number(id);
  });
}

// ----- Logged-in user (session) -----
function getSession() {
  const data = localStorage.getItem(KEY_SESSION);
  return data ? JSON.parse(data) : null;
}

function saveSession(user) {
  localStorage.setItem(KEY_SESSION, JSON.stringify(user));
}

function clearSession() {
  localStorage.removeItem(KEY_SESSION);
}
