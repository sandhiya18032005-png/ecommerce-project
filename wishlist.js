let LikedItems = JSON.parse(localStorage.getItem("LikedItems")) || [];

function Wishlist() {
  document.getElementById("LikedPage").innerHTML =
    LikedItems.map((item) => {
      let { id, img, title, price } = item;
      return `
        <div class="product-card">
          <img src="${img}" alt="">
          <h3>${title}</h3>
          <p class="price">₹ ${price}</p>
          <button class="remove-btn" onclick="RemoveFromWishlist(${id})">
            Remove
          </button>
        </div>
      `;
    }).join("");
}

function RemoveFromWishlist(id) {
  LikedItems = LikedItems.filter(item => item.id !== id);

  localStorage.setItem("LikedItems", JSON.stringify(LikedItems));

  Wishlist();
  alert("This item removed from wishlist!");
}

Wishlist();