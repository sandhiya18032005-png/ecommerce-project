product =[
    {
        id:1,
        like:"false",
        title:"Metformin 500mg",
        innerTitle:"Blood sugar control tablet",
        price:120,
        subPrice:100,
        rating:"4.6",
        viewers:120,
        img:"./images/Diabetes1.jpg",
        about:"Metformin is used to control high blood sugar levels in people with type 2 diabetes. Helps improve insulin response and reduce glucose production in the liver."
    },
    {
        id:2,
        like:"false",
        title:"Insulin Injection",
        innerTitle:"Diabetes hormone therapy",
        price:450,
        subPrice:400,
        rating:"4.1",
        viewers:320,
        img:"./images/diabetes2.jpg",
        about:"Insulin injections manage blood sugar in Type 1 and Type 2 diabetes by replacing or supplementing the body’s natural insulin, preventing complications."
    },
    {
        id:3,
        like:"false",
        title:"Glucometer Machine",
        innerTitle:"Blood sugar testing device",
        price:750,
        subPrice:700,
        rating:"3.8",
        viewers:250,
        img:"./images/diabetes3.jpg",
        about:"A glucometer is a compact, portable medical device used to measure blood glucose (sugar) levels, essential for managing diabetes by analyzing a small blood sample from a finger prick. "
    },
    {
        id:4,
        like:"false",
        title:"Sugar Test Strips",
        innerTitle:"Compatible with glucometer",
        price:520,
        subPrice:500,
        rating:"4.3",
        viewers:180,
        img:"./images/diabetes4.jpg",
        about:"Diabetes test strips are an easy way to test your blood sugar, aka your glucose levels. This is important for people with diabetes."
    },
    {
        id:5,
        like:"false",
        title:"Glimepiride 1mg",
        innerTitle:"Oral diabetes medicine",
        price:180,
        subPrice:150,
        rating:"4.7",
        viewers:260,
        img:"./images/diabetes5.jpg",
        about:"Glimepiride 1mg is an oral, sulfonylurea medication used to lower blood sugar in adults with Type 2 diabetes. "
    },
    {
        id:6,
        like:"false",
        title:"Lancet Needles",
        innerTitle:"Finger prick testing needles",
        price:150,
        subPrice:120,
        rating:"3.6",
        viewers:330,
        img:"./images/diabetes6.jpg",
        about:"Lancet needles are small, sterile, single use, medical-grade devices designed to prick the skin usually the fingertip for capillary blood sample."
    },
    {
        id:7,
        like:"false",
        title:"Sitagliptin 50mg",
        innerTitle:"Type 2 diabetes control tablet",
        price:320,
        subPrice:300,
        rating:"4.2",
        viewers:170,
        img:"./images/diabetes7.jpg",
        about:"Sitagliptin 50mg is a prescription oral medication used to improve glycemic control in adults with type 2 diabetes."
    },
    {
        id:8,
        like:"false",
        title:"Diabetic Foot Care Cream",
        innerTitle:"Skin protection & healing",
        price:210,
        subPrice:190,
        rating:"4.0",
        viewers:190,
        img:"./images/diabetes8.jpg",
        about:"Keeping diabetes under control through effective disease management can lower risks of diabetes complications."
    },
];

localStorage.setItem("Products", JSON.stringify(product));


document.getElementById("medicine-product").innerHTML = product.map((item,index)=>{
    // console.log(item);

    let {id,img,title,innerTitle,price} = item

    return`
        <div class="medicine-card">
        <img src="${img}" alt="Sitagliptin">
       <h6>${title}</h6>
      <p>${innerTitle}</p>
      <div class="price-row">
        <span class="price">₹ ${price}</span>
        <button class="cart-btn" onclick="viewProduct(${id})">View Product</button>
      </div>
    </div>
    `;
    
}).join(" ")

function TotalCount() {
    let cart = JSON.parse(localStorage.getItem("OrderTablet")) || [];
    let totalCount = cart.reduce((sum, item) => sum + (item.count || 1), 0);
    let countElement = document.getElementById("count");
    if (countElement) {
        countElement.textContent = totalCount;
    }
    
}
TotalCount();

function viewProduct(item) {
    // console.log(item);
    window.location.href=`./tabletProduct.html?id=${item}`
    
}

