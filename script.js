
const products = [
    {
        id:1,
        name:"Wireless Earbuds",
        price:1299,
        image: "https://m.media-amazon.com/images/I/61CGHv6kmWL._AC_UY218_.jpg"
    },
    {
        id:2,
        name:"Smart Watch",
        price:2499,
        image: "https://m.media-amazon.com/images/I/71X8NdnCsvL._AC_UY218_.jpg"
    },
    {
        id:3,
        name:"Backpack",
        price:799,
        image: "https://m.media-amazon.com/images/I/610tqjEpDUL._AC_UY218_.jpg"

    },
    {
        id:4,
        name:"iPhone",
        price:88999,
        image: "https://m.media-amazon.com/images/I/71xb2xkN5qL._AC_UY218_.jpg"
    }
    
];

//Format price

function formatPrice(num){
    return '₹' + num.toString();
}

//create product card
function createProductCard(p){
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
    <div class="product-image">
        <img src="${p.image}" alt="${p.name}" style="max-width:100%; border-radius:6px;">
    </div>
    <div class="product-name">${p.name}</div>
    <div class="product-price">${formatPrice(p.price)}</div>
    <button class="btn add-to-cart" data-id="${p.id}">Add to cart</button>
`;
    return card;
}
//render all product

function renderProducts(){
    const grid = document.getElementById('products');
    grid.innerHTML= '';
    products.forEach(p => grid.appendChild(createProductCard(p)));
}
//cart data
let cart = JSON.parse(localStorage.getItem('cart')) || [];

//// Update cart count in UI

function updateCartCount() {
  const count = cart.reduce((s, item) => s + (item.qty || 0), 0);
  document.getElementById('cart-count').textContent = count;
}
//add product to cart

function addToCart(product) {
  const item = cart.find(i => i.id === product.id);
  if (item) item.qty += 1;
  else cart.push({ ...product, qty: 1 });
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
}

//initialize page
function init() {
    renderProducts();
    updateCartCount(); // Show existing cart count on page load

    document.addEventListener('click', (e) => {
        if (e.target.matches('.add-to-cart')) {
            const id = Number(e.target.dataset.id);
            const product = products.find(x => x.id === id);
            
            addToCart(product); // <-- actually add the product
            alert(`${product.name} added to cart!`);
        }
    });
}

document.addEventListener('DOMContentLoaded', init);

