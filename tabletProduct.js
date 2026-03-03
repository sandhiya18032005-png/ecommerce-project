function changeImg(itemId){
  document.getElementById("mainImage").src = itemId.src;
}

  let getId = new URLSearchParams(window.location.search).get("id");
  
  let ItemIdCN = Number(getId);

  let TabletProducts = JSON.parse(localStorage.getItem("Products")) || [];

// console.log(TabletProducts);

function render() {
document.getElementById("product-items").innerHTML = TabletProducts.filter((item)=>item.id === ItemIdCN)
.map((item,index)=>{
  // console.log(item);

  let {id,img,title,innerTitle,price,subPrice,rating,viewers,like,about} = item

  return`
    <div class="row g-4">

    <div class="col-lg-6">

      <img id="mainImage" src="${img}" class="main-img">

      <div class="thumb-row">
        <img src="https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=200" onclick="changeImg(this)">
        <img src="https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=200" onclick="changeImg(this)">
        <img src="https://images.unsplash.com/photo-1573883430697-4c3479aae6b9?w=200" onclick="changeImg(this)">
        <img src="https://images.unsplash.com/photo-1573883430697-4c3479aae6b9?w=200" onclick="changeImg(this)">
      </div>

    </div>

    <div class="col-lg-6">

      <h2 class="product-title">${title}</h2>
      <h4>${innerTitle}</h4>

      <span class="badge bg-success mb-2">Diabetes Care</span>

      <p class="fw-bold">${rating} ★ (${viewers} reviews)</p>

      <p>
        <strong>MRP:</strong>
        <span class="old-price">₹ ${subPrice}</span>
      </p>

      <p>
        <strong>Offer Price:</strong>
        <span class="new-price">₹ ${price}</span>
      </p>

      <h4 class="mt-3">About This Medicine:</h4>

      <p>
        ${about}
      </p>

      <ul class="feature-list">
        <li><i class="fa-solid fa-circle-check"></i> Category: Anti-diabetic</li>
        <li><i class="fa-solid fa-circle-check"></i> Available: In stock</li>
        <li><i class="fa-solid fa-circle-check"></i> Prescription: Required</li>
        <li><i class="fa-solid fa-circle-check"></i> Delivery: All over India</li>
        <li><i class="fa-solid fa-circle-check"></i> Shipping: Free</li>
      </ul>

      <div class="cart-box">
        <input type="number" value="1" min="1" class="qty">

        <button class="add-btn" onclick="AddToCart(${id})">
          Add to Cart <i class="fa-solid fa-cart-shopping"></i>
        </button>

        <span onclick="LikeProduct(${id})">
        ${like ? ` <i class="fa-regular fa-heart"></i> ` : ` <i class="fa-solid fa-heart ht"></i> `}
        </span>
        
      </div>

    </div>

  </div>
  `
  
}).join(" ")
}

render();


let addProduct =JSON.parse(localStorage.getItem("OrderTablet")) || [];

let LikedItems =JSON.parse(localStorage.getItem("LikedItems")) || [];


function AddToCart(itemId) {
  let FindTheProducts = TabletProducts.find((v,i)=>{
    return v.id === itemId;
  });

  if (addProduct.some((item)=> item.id === itemId)) {
    alert("This product is already in cart!");
    return;
  }
  
  addProduct.push({...FindTheProducts , count:1});
  localStorage.setItem("OrderTablet",JSON.stringify(addProduct));
}


function LikeProduct(itemId) {

  TabletProducts = TabletProducts.map(v =>
    v.id === itemId ? { ...v, like: !v.like } : v
  );

  let LikeListAdded = TabletProducts.find(v => v.id === itemId);

  if (LikedItems.some(item => item.id === itemId)) {
    LikedItems = LikedItems.filter(del => del.id !== itemId);
  } else {
    LikedItems.push(LikeListAdded);
  }

  localStorage.setItem("LikedItems", JSON.stringify(LikedItems));
  localStorage.setItem("Products", JSON.stringify(TabletProducts));

  render();
}


function TotalCount() {
    let cart = JSON.parse(localStorage.getItem("OrderTablet")) || [];
    let totalCount = cart.reduce((sum, item) => sum + (item.count || 1), 0);
    let countElement = document.getElementById("count");
    if (countElement) {
        countElement.textContent = totalCount;
    }
    
}
TotalCount();