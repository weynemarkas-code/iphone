const products = [
  {name:"iPhone 17", price:119999, old:129999, type:"new", color:"#b9b1d8", tag:"NEW", image:"assets/iphone-17-with-box.png"},
  {name:"iPhone 16", price:99999, old:109999, type:"deal", color:"#7e91d6", tag:"DEAL", image:"assets/iphone-16-with-box.png"},
  {name:"iPhone 15", price:84999, old:94999, type:"deal", color:"#222", tag:"DEAL", image:"assets/iphone-15-with-box.png"},
  {name:"iPhone 14", price:69999, old:79999, type:"new", color:"#b7c9df", tag:"POPULAR", image:"assets/iphone-14-with-box.png"},
  {name:"iPhone 13", price:59999, old:67999, type:"deal", color:"#6c82b8", tag:"DEAL"},
  {name:"iPhone 12", price:49999, old:57999, type:"new", color:"#222", tag:"VALUE"},
  {name:"iPhone 11", price:39999, old:45999, type:"deal", color:"#b4b4b4", tag:"DEAL"},
  {name:"iPhone SE", price:32999, old:36999, type:"new", color:"#555", tag:"COMPACT"}
];

let cart = [];
const money = n => "KSh " + n.toLocaleString("en-KE");

function renderProducts(filter="all"){
  const grid = document.getElementById("productGrid");
  grid.innerHTML = products
    .filter(p => filter==="all" || p.type===filter)
    .map((p,i)=>`
      <article class="product">
        <div class="product-img">
          <span class="tag">${p.tag}</span>
          ${p.image
            ? `<img class="product-photo" src="${p.image}" alt="${p.name} with box">`
            : `<div class="mini-phone" style="--phone:${p.color}"><div class="mini-cam"></div></div>`}
        </div>
        <h3>${p.name}</h3>
        <p>With original box • Quality checked</p>
        <span class="price">${money(p.price)}</span>
        <span class="old">${money(p.old)}</span>
        <button class="btn primary add" onclick="addToCart(${i})">Add to Cart</button>
      </article>`).join("");
}
function addToCart(i){ cart.push(products[i]); updateCart(); openCart(); }
function updateCart(){
  document.getElementById("cartCount").textContent=cart.length;
  document.getElementById("cartItems").innerHTML=cart.length
    ? cart.map((p,i)=>`<div class="cart-item"><span>${p.name}</span><b>${money(p.price)}</b></div>`).join("")
    : "<p>Your cart is empty.</p>";
  document.getElementById("cartTotal").textContent=money(cart.reduce((s,p)=>s+p.price,0));
}
function openCart(){document.getElementById("cartPanel").classList.add("open");document.getElementById("overlay").classList.add("show")}
function closeCart(){document.getElementById("cartPanel").classList.remove("open");document.getElementById("overlay").classList.remove("show")}
document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".filter").forEach(b=>b.classList.remove("active"));btn.classList.add("active");renderProducts(btn.dataset.filter)}));
document.getElementById("cartBtn").onclick=openCart;
document.getElementById("closeCart").onclick=closeCart;
document.getElementById("overlay").onclick=closeCart;
document.getElementById("checkout").onclick=()=>{
  if(!cart.length){ alert("Your cart is empty."); return; }
  const total = cart.reduce((s,p)=>s+p.price,0);
  const items = cart.map(p=>p.name).join(", ");
  const phone = "0725358095";
  const message = `Order: ${items}\nTotal: KSh ${total.toLocaleString("en-KE")}\nM-Pesa number: ${phone}`;
  alert(`M-Pesa checkout\n\nSend KSh ${total.toLocaleString("en-KE")} to:\n${phone}\n\nItems: ${items}\n\nAfter payment, contact the shop with your M-Pesa confirmation message.`);
};
renderProducts();
updateCart();
