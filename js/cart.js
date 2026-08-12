// =============================
// Coffee Hub - Cart Page
// =============================

localStorage.removeItem("buyNow");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartItems = document.getElementById("cartItems");
const grandTotal = document.getElementById("grandTotal");

function updateCartCount() {
    let totalItems = 0;
    cart.forEach(item => {
        totalItems += item.quantity;
    });

    const cartCount = document.getElementById("cartCount");
    if (cartCount) {
        cartCount.innerText = totalItems;
    }
}

// Display Cart
displayCart();

function displayCart() {
    if (!cartItems) return;
    
    cartItems.innerHTML = "";
    let total = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <h2 style="text-align:center;color:#666;">
                Your Cart is Empty ☕
            </h2>
        `;
        if (grandTotal) grandTotal.innerText = 0;
        updateCartCount();
        return;
    }

    cart.forEach((item, index) => {
        let itemTotal = item.price * item.quantity;
        total += itemTotal;

        cartItems.innerHTML += `
        <div class="cart-card">
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-details">
                <h3>${item.name}</h3>
                <p><strong>Price :</strong> ₹${item.price}</p>
                <p><strong>Quantity :</strong> 
                    <button class="qty-btn" onclick="decreaseQty(${index})">-</button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" onclick="increaseQty(${index})">+</button>
                </p>
                <h3>Total : ₹${itemTotal}</h3>
                <button class="remove-btn" onclick="removeItem(${index})">
                    <i class="fa-solid fa-trash"></i> Remove
                </button>
            </div>
        </div>
        `;
    });

    if (grandTotal) grandTotal.innerText = total;
    updateCartCount();
}

// Increase Quantity
function increaseQty(index) {
    cart[index].quantity++;
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
}

// Decrease Quantity
function decreaseQty(index) {
    if (cart[index].quantity > 1) {
        cart[index].quantity--;
        localStorage.setItem("cart", JSON.stringify(cart));
        displayCart();
    }
}

// Remove Item
function removeItem(index) {
    if (confirm("Remove this item from cart?")) {
        cart.splice(index, 1);
        localStorage.setItem("cart", JSON.stringify(cart));
        displayCart();
    }
}