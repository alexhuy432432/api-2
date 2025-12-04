// BT Thiết kế giao diện trang chi tiết sản phẩm dữ liệu lấy từ api
// bỏ meta, dimensions, thumbnail
const params = new URLSearchParams(window.location.search);
const productId = params.get("id");
console.log(productId);

const apiUrl = "https://dummyjson.com/products";

async function loadProductDetail() {
  const productDetail = await fetch(`${apiUrl}/${productId}`);
  const p = await productDetail.json();
  console.log(p);

  document.getElementById("productDetails").innerHTML = `
  <h1>${p.title}</h1>
   <div class="row">

      <!-- IMAGE -->
      <div class="col-md-5">
        <img src="${p.images[0]}" class="product-img mb-3" alt="${p.title}">
      </div>

      <!-- thông tin sản phẩm -->
      <div class="col-md-7">
        <p class="text-muted">Category: ${p.category}</p>

        <div class="d-flex align-items-center gap-2 mb-2">
          <h4 class="text-danger">$${p.price}</h4>
          <span class="badge bg-success">-${p.discountPercentage}%</span>
        </div>
         <p>${p.description}</p>

        <p><strong>Brand:</strong> ${p.brand}</p>
        <p><strong>Stock:</strong> ${p.stock} sản phẩm</p>
        <p><strong>Availability:</strong> ${p.availabilityStatus}</p>
        <p><strong>Shipping:</strong> ${p.shippingInformation}</p>
        <p><strong>Return Policy:</strong> ${p.returnPolicy}</p>
        <p><strong>Warranty:</strong> ${p.warrantyInformation}</p>
        <p><strong>Minimum Order Quantity:</strong> ${
          p.minimumOrderQuantity
        }</p>
        <!--  rating sản phẩm -->
         <p class="mt-3">
          <strong>Rating:</strong>
         <span class="text-warning"> ${
           p.rating
         } <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-star-fill" viewBox="0 0 16 16">
  <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z"/>
</svg> </span>
        </p>
        <!--  thẻ tag-->
          <div class="mt-3">
          <strong>Tags:</strong><br>
          ${p.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
        </div>
      </div>
      <!-- reviews sản phẩm -->
      <h4 class="mb-3">Đánh giá (${p.reviews.length})</h4>
    ${p.reviews
      .map(
        (r) => `
            <div class="d-flex gap-3 p-3 mb-3 rounded border bg-white shadow-sm review-box">
             <div class="rounded-circle bg-secondary text-white d-flex justify-content-center align-items-center" 
               style="width:45px; height:45px; font-size:18px;">
            ${r.reviewerName.charAt(0)}
          </div>
                <strong>${r.reviewerName}</strong> 
              <span class="text-warning">   (${
                r.rating
              } <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-star-fill" viewBox="0 0 16 16">
  <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z"/>
</svg>) </span>
            <p class="mb-1">${r.comment}</p>
           <small class="text-muted">${new Date(
             r.date
           ).toLocaleDateString()}</small>
            </div>
       
        `
      )
      .join("")}
  `;
}

loadProductDetail();
