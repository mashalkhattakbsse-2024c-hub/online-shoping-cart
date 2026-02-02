
const localProducts = [
    { id: 1, name: "T-Shirt", price: 25, img: "https://via.placeholder.com/150/000000/FFFFFF/?text=T-Shirt" },
    { id: 2, name: "Jeans", price: 40, img: "https://via.placeholder.com/150/000000/FFFFFF/?text=Jeans" },
    { id: 3, name: "Shoes", price: 60, img: "https://via.placeholder.com/150/000000/FFFFFF/?text=Shoes" },
    { id: 4, name: "Watch", price: 80, img: "https://via.placeholder.com/150/000000/FFFFFF/?text=Watch" },
    { id: 5, name: "Rings", price: 55, img: "https://via.placeholder.com/150/000000/FFFFFF/?text=Rings" },
    { id: 6, name: "Glasses", price: 30, img: "https://via.placeholder.com/150/000000/FFFFFF/?text=Glasses" },
    { id: 7, name: "Caps", price: 35, img: "https://via.placeholder.com/150/000000/FFFFFF/?text=Caps" },
    { id: 8, name: "Jackets", price: 39, img: "https://via.placeholder.com/150/000000/FFFFFF/?text=Jackets" },
];

let cart = [];
let currentUserEmail = ""; 


const productList = document.getElementById("product-list");
const cartItemsList = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const totalSpan = document.getElementById("total");
const cartPanel = document.getElementById("cart-panel");
const cartBtn = document.getElementById("cart-btn");
const closeCartBtn = document.getElementById("close-cart");
const loginOverlay = document.getElementById("login-overlay");
const welcomeMsg = document.getElementById("welcome-msg");


function loginUser() {
    const emailInput = document.getElementById("user-email").value;
    if (emailInput.trim() === "") {
        alert("Please enter a valid email!");
        return;
    }
    
    currentUserEmail = emailInput;
    
    
    loginOverlay.style.display = "none";
    welcomeMsg.style.display = "block";
    welcomeMsg.innerText = "👤 " + currentUserEmail;
    
    
    loadProducts();
}


async function loadProducts() {
    productList.innerHTML = ""; 
    let productsToDisplay = localProducts; 

    
    try {
        const response = await fetch('http://127.0.0.1:5000/api/products');
        if(response.ok) {
            productsToDisplay = await response.json();
        }
    } catch (error) {
        console.log("Server offline hai, local data use ho raha hai.");
    }

   
    productsToDisplay.forEach(p => {
        const div = document.createElement("div");
        div.classList.add("product-card");
        div.innerHTML = `
            <img src="${p.img}" alt="${p.name}">
            <h3>${p.name}</h3>
            <p>$${p.price}</p>
            <button onclick="addToCart(${p.id}, '${p.name}', ${p.price})">Add to Cart</button>
        `;
        productList.appendChild(div);
    });
}


function addToCart(id, name, price) {
   
    cart.push({ id, name, price });
    updateCartUI();
    
    
    cartPanel.classList.add("open");
}


function removeFromCart(index) {
    cart.splice(index, 1); 
    updateCartUI(); 
}


function updateCartUI() {
    cartItemsList.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;
        const li = document.createElement("li");
        
        
        li.innerHTML = `
            <span>${item.name} - $${item.price}</span>
            <button class="remove-btn" onclick="removeFromCart(${index})">❌</button>
        `;
        cartItemsList.appendChild(li);
    });

    cartCount.innerText = cart.length;
    totalSpan.innerText = total;
}


document.getElementById("checkout-btn").onclick = async () => {
    if (cart.length === 0) {
        alert("Cart is empty!");
        return;
    }

    const orderData = {
        email: currentUserEmail,
        cart: cart,
        total: totalSpan.innerText
    };

    try {
        const response = await fetch('http://127.0.0.1:5000/api/checkout', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(orderData)
        });
        
        const result = await response.json();
        alert(result.message || "Order Placed Successfully!");
        
        
        cart = [];
        updateCartUI();
        cartPanel.classList.remove("open");
        
    } catch (error) {
     
        alert(`Order Placed for ${currentUserEmail}! (Server Offline)`);
        cart = [];
        updateCartUI();
        cartPanel.classList.remove("open");
    }
};


cartBtn.addEventListener("click", () => {
    cartPanel.classList.add("open");
});

closeCartBtn.addEventListener("click", () => {
    cartPanel.classList.remove("open");
});