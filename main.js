const apiUrl = "https://dummyjson.com/products";

const productBody = document.querySelector(".product-body");
const modal = new bootstrap.Modal(document.getElementById("productModal"));
const toast = new bootstrap.Toast(document.getElementById("toastBox"));
const pagination = document.getElementById("pagination");

let products = [];
let filtered = [];
let page = 1;
let perPage = 8; // mỗi trang 8 sản phẩm

// Toast
function showToast(msg) {
  document.getElementById("toastMsg").innerHTML = msg;
  toast.show();
}

// Tải sản phẩm
async function loadProducts() {
  const res = await fetch(apiUrl);
  const data = await res.json();
  products = data.products;
  filtered = [...products];

  renderProducts();
  renderPagination();
}
loadProducts();

// Render danh sách dưới dạng CARD
function renderProducts() {
  const start = (page - 1) * perPage;
  const end = start + perPage;
  const list = filtered.slice(start, end);

  productBody.innerHTML = list
    .map(
      (p) => `
      <div class="col-md-3 col-sm-6 mb-4">
        <div class="card h-100 shadow-sm">
          <img src="${p.thumbnail}" class="card-img-top" />
          <div class="card-body text-center">
            <h5 class="card-title">${p.title}</h5>
            <p class="text-muted">$${p.price}</p>

            <div class="d-flex justify-content-center gap-2">
              <button class="btn btn-sm btn-primary" onclick="viewDetails(${p.id})">View</button>
              <button class="btn btn-sm btn-warning" onclick="openEditModal(${p.id})">Edit</button>
              <button class="btn btn-sm btn-danger" onclick="deleteProduct(${p.id})">Delete</button>
            </div>
          </div>
        </div>
      </div>
    `
    )
    .join("");
}

// Phân trang
async function renderPagination() {
  const totalPage = Math.ceil(filtered.length / perPage);
  let html = "";

  for (let i = 1; i <= totalPage; i++) {
    html += `
      <li class="page-item ${i === page ? "active" : ""}">
        <button class="page-link" onclick="goToPage(${i})">${i}</button>
      </li>
    `;
  }

  pagination.innerHTML = html;
}

function goToPage(i) {
  page = i;
  renderProducts();
  renderPagination();
}

// Tìm kiếm
function searchProducts() {
  const text = document.getElementById("searchInput").value.toLowerCase();

  filtered = products.filter((p) => p.title.toLowerCase().includes(text));

  page = 1;
  renderProducts();
  renderPagination();
}

// Modal thêm sản phẩm
function openAddModal() {
  document.getElementById("modalTitle").innerText = "Tạo mới sản phẩm";
  document.getElementById("productForm").reset();
  document.getElementById("productId").value = "";
  modal.show();
}

// Mở modal sửa
async function openEditModal(id) {
  document.getElementById("modalTitle").innerText = "Chỉnh sửa sản phẩm";

  const res = await fetch(`${apiUrl}/${id}`);
  const p = await res.json();

  document.getElementById("productId").value = p.id;
  document.getElementById("title").value = p.title;
  document.getElementById("description").value = p.description;
  document.getElementById("category").value = p.category;
  document.getElementById("price").value = p.price;
  document.getElementById("stock").value = p.stock;

  modal.show();
}

// Submit form (Add + Update)
document.getElementById("productForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const id = document.getElementById("productId").value;

  const data = {
    title: title.value,
    description: description.value,
    price: price.value,
    stock: stock.value,
    category: category.value,
  };

  if (id) {
    await fetch(`${apiUrl}/${id}`, {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(data),
    });
    showToast("Cập nhật sản phẩm thành công!");
  } else {
    await fetch(`${apiUrl}/add`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(data),
    });
    showToast("Tạo mới sản phẩm thành công!");
  }

  modal.hide();
  loadProducts();
});

// Xoá sản phẩm
async function deleteProduct(id) {
  if (!confirm("Bạn có chắc muốn xoá sản phẩm này?")) return;

  await fetch(`${apiUrl}/${id}`, {
    method: "DELETE",
  });

  showToast("Xoá sản phẩm thành công!");
  loadProducts();
}

// Chuyển sang trang chi tiết
function viewDetails(id) {
  window.location.href = `product-detail.html?id=${id}`;
}
