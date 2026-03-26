const products = [
  { id: 1, name: "Shoes", price: 1000, image: "shoes.jpg" },
  { id: 2, name: "Watch", price: 1500, image: "watch.jpg" },
  { id: 3, name: "Bag", price: 800, image: "handbag.jpg" },
  { id: 4, name: "Headphones", price: 1200, image: "headphones.jpg" }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function displayProducts() {
  const productList = document.getElementById("product-list");
  productList.innerHTML = "";

  products.forEach(product => {
    productList.innerHTML += `
      <div class="product">
        <img src="${product.image}">
        <h3>${product.name}</h3>
        <p>₹${product.price}</p>
        <button onclick="addToCart(${product.id})">Add to Cart</button>
      </div>
    `;
  });
}

function addToCart(id) {
  cart.push(id);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  document.getElementById("cart-count").innerText = cart.length;
}

displayProducts();
updateCartCount();