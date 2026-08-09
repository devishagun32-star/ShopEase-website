const cartContainer = document.getElementById("cart-container");
const totalPrice = document.getElementById("total-price");

async function loadCart() {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    if(cart.length===0){

        cartContainer.innerHTML="<h2>Cart is Empty</h2>";
        totalPrice.innerHTML="";
        return;
    }

    const response=await fetch("https://fakestoreapi.com/products");

    const products=await response.json();

    let total=0;

    cartContainer.innerHTML="";

    cart.forEach(id=>{

        const product=products.find(item=>item.id===id);

        if(product){

            total+=product.price;

            cartContainer.innerHTML+=`

            <div class="product-card">

            <img src="${product.image}">

            <h3>${product.title}</h3>

            <p>$${product.price}</p>

            <button onclick="removeItem(${id})">
            Remove
            </button>

            </div>

            `;

        }

    });

    totalPrice.innerHTML=`Total Price : $${total.toFixed(2)}`;

}

function removeItem(id){

    let cart=JSON.parse(localStorage.getItem("cart"))||[];

    const index=cart.indexOf(id);

    if(index>-1){

        cart.splice(index,1);

    }

    localStorage.setItem("cart",JSON.stringify(cart));

    loadCart();

}

function clearCart(){

    localStorage.removeItem("cart");

    loadCart();

}

loadCart();