// Mock product data
const PRODUCTS = [
  { id:1, title:"Smartphone X10", price:299, cat:"Electronics", img:"https://picsum.photos/300?1" },
  { id:2, title:"Wireless Headphones", price:89, cat:"Electronics", img:"https://picsum.photos/300?2" },
  { id:3, title:"Men's Jacket", price:59, cat:"Fashion", img:"https://picsum.photos/300?3" },
  { id:4, title:"Women's Sneakers", price:75, cat:"Fashion", img:"https://picsum.photos/300?4" },
  { id:5, title:"Sofa Cushion", price:20, cat:"Home", img:"https://picsum.photos/300?5" },
  { id:6, title:"Decor Lamp", price:40, cat:"Home", img:"https://picsum.photos/300?6" }
];

const productsBox = document.getElementById("products");
const searchInput = document.getElementById("search");
const catItems = document.querySelectorAll("#categoryList li");

// Render products
function renderProducts(list){
  productsBox.innerHTML = "";
  list.forEach(p => {
    productsBox.innerHTML += `
      <div class="card">
        <img src="${p.img}">
        <div class="info">
          <h4>${p.title}</h4>
          <p>$${p.price}</p>
        </div>
        <button onclick="addToCart('${p.title}')">Add to Cart</button>
      </div>
    `;
  });
}

// Simple mock add-to-cart
function addToCart(name){
  alert(name + " added to cart!");
}

// Category filter
catItems.forEach(li=>{
  li.onclick = ()=>{
    document.querySelector("#categoryList .active").classList.remove("active");
    li.classList.add("active");
    const category = li.dataset.cat;

    if(category === "All") renderProducts(PRODUCTS);
    else renderProducts(PRODUCTS.filter(p=>p.cat===category));
  };
});

// Search filter
searchInput.oninput = ()=>{
  const q = searchInput.value.toLowerCase();
  const filtered = PRODUCTS.filter(p =>
    p.title.toLowerCase().includes(q) ||
    p.cat.toLowerCase().includes(q)
  );
  renderProducts(filtered);
};

// Initial load
renderProducts(PRODUCTS);
