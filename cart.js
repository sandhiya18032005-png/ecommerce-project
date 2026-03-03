let TabletProducts = JSON.parse(localStorage.getItem("OrderTablet")) || [];

// console.log(TabletProducts);

function render() {

  if (TabletProducts.length === 0) {
    
    document.getElementById("cart").innerHTML = `
    <td colspan=6><img id="img2" src="https://img.freepik.com/premium-vector/modern-design-concept-your-cart-is-empty_637684-361.jpg"/></td>
    `;
    
  }
  else{

    document.getElementById("cart").innerHTML = TabletProducts.map((item ,index)=>{

    let {id,img,title,innerTitle,price,subPrice,rating,viewers,count} = item

    return`
    <tr class="p">
    <td class="image"><img src="${img}" /></td>
    <td class="name">${title}</td>
    <td class="price">₹ ${price}</td>
    <td class="amount">
      <button id="inc" onclick="IncreaseItem(${id} , 'inc')">+</button>
      <span>${count}</span>
      <button id="dec" onclick="IncreaseItem(${id} , 'dec')">-</button>
    </td>
    <td class="pricesubtotal">₹ ${price * count}</td>
    <td class="remove"><div onclick="deleteItem(${id})">&times</div></td>
  </tr>
    `;

 }).join(" ")
 
 }

}
render();


 function deleteItem(itemId) {
  TabletProducts = TabletProducts.filter((del)=>{
    return del.id !== itemId;
  });
  localStorage.setItem("OrderTablet",JSON.stringify(TabletProducts));
  render();
  calculateAmount();
  TotalCount();
 }

  function IncreaseItem(ProId , type) {

  if (type === "inc") {
    TabletProducts = TabletProducts.map((item)=>{
      return item.id === ProId ? {...item,count:item.count+1}:item;
    });
   }
   else if (type === "dec") {
    TabletProducts = TabletProducts.map((item)=>{
      return item.id === ProId ? {...item,count:Math.max(1,item.count-1)}:item;
    });
    }
    localStorage.setItem("OrderTablet",JSON.stringify(TabletProducts));
    render();
    calculateAmount();
    TotalCount();
  }


  function calculateAmount() {
  
  let subtotal = TabletProducts.reduce((sum, item) => {
    return sum + (item.price * item.count);
  }, 0);

  let total = TabletProducts.reduce((sum, item) => {
    return sum + (item.price * item.count);
  }, 0);

  document.getElementById("total").innerHTML = "₹ " + total.toLocaleString("en-IN");
  document.getElementById("subtotal").innerHTML = "₹ " + subtotal.toLocaleString("en-IN");
}

calculateAmount();

function TotalCount() {
    let cart = JSON.parse(localStorage.getItem("OrderTablet")) || [];
    let totalCount = cart.reduce((sum, item) => sum + (item.count || 1), 0);
    let countElement = document.getElementById("count");
    if (countElement) {
        countElement.textContent = totalCount;
    }
    
}
TotalCount();