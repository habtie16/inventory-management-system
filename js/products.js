// products.js - shows the product table with search, filter and delete

const tableBody = document.getElementById("productBody");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const emptyMessage = document.getElementById("emptyMessage");
const addLink = document.getElementById("addProductLink");

const session = getSession();
const isAdmin = session !== null && session.role === "admin";

// Only the Admin can add, edit and delete
if (!isAdmin && addLink) {
  addLink.style.display = "none";
}

// Put the categories into the filter list
function fillCategories() {
  const categories = [];
  getProducts().forEach(function (p) {
    if (!categories.includes(p.category)) {
      categories.push(p.category);
    }
  });
  categories.forEach(function (c) {
    const option = document.createElement("option");
    option.value = c;
    option.textContent = c;
    categoryFilter.appendChild(option);
  });
}

// Add one cell with text to a table row
function addCell(row, text) {
  const cell = document.createElement("td");
  cell.textContent = text;
  row.appendChild(cell);
  return cell;
}

// Show the products that match the search and the category
function showProducts() {
  const search = searchInput.value.trim().toLowerCase();
  const category = categoryFilter.value;

  const list = getProducts().filter(function (p) {
    const matchName = p.name.toLowerCase().includes(search);
    const matchCategory = category === "" || p.category === category;
    return matchName && matchCategory;
  });

  tableBody.innerHTML = "";

  list.forEach(function (p) {
    const row = document.createElement("tr");
    if (p.quantity < LOW_STOCK_LEVEL) {
      row.className = "low-stock";
    }

    addCell(row, p.name);
    addCell(row, p.category);
    addCell(row, p.quantity);
    addCell(row, p.price);

    const actions = addCell(row, "");

    const viewLink = document.createElement("a");
    viewLink.href = "product-details.html?id=" + p.id;
    viewLink.textContent = "View ";
    actions.appendChild(viewLink);

    if (isAdmin) {
      const editLink = document.createElement("a");
      editLink.href = "product-form.html?id=" + p.id;
      editLink.textContent = "Edit ";
      actions.appendChild(editLink);

      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "Delete";
      deleteBtn.className = "danger";
      deleteBtn.addEventListener("click", function () {
        deleteProduct(p.id);
      });
      actions.appendChild(deleteBtn);
    }

    tableBody.appendChild(row);
  });

  emptyMessage.textContent = list.length === 0 ? "No products found." : "";
}

// Delete a product after the user confirms
function deleteProduct(id) {
  if (!confirm("Delete this product?")) {
    return;
  }
  const remaining = getProducts().filter(function (p) {
    return p.id !== id;
  });
  saveProducts(remaining);
  showProducts();
}

searchInput.addEventListener("input", showProducts);
categoryFilter.addEventListener("change", showProducts);

fillCategories();
showProducts();
