const productContainer = document.getElementById("product-container");
const searchInput = document.getElementById("search");

let allProducts = [];

// Fetch Products
async function fetchProducts() {
    try {
        productContainer.innerHTML = "<h2>Loading...</h2>";

        const response = await fetch("https://fakestoreapi.com/products");

        if (!response.ok) {
            throw new Error("Failed to fetch products");
        }

        allProducts = await response.json();

        displayProducts(allProducts);

    } catch (error) {
        productContainer.innerHTML = `<h2>${error.message}</h2>`;
    }
}

// Display Products
function displayProducts(products) {

    productContainer.innerHTML = "";

    products.forEach(product => {

        productContainer.innerHTML += `
        <div class="product-card">
            <img src="${product.image}" alt="${product.title}">
            <h3>${product.title}</h3>
            <p>$${product.price}</p>
            <button onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        </div>
        `;
    });

}

// Search Products
if (searchInput) {
    searchInput.addEventListener("keyup", () => {

        const keyword = searchInput.value.toLowerCase();

        const filtered = allProducts.filter(product =>
            product.title.toLowerCase().includes(keyword)
        );

        displayProducts(filtered);

    });
}

// Add to Cart
function addToCart(id) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push(id);

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Product Added Successfully");

}
const category = document.getElementById("category");

if(category){

category.addEventListener("change",()=>{

    const value = category.value;

    if(value==="all"){

        displayProducts(allProducts);

    }else{

        const filtered = allProducts.filter(product=>

            product.category===value

        );

        displayProducts(filtered);

    }

});

}

fetchProducts();