// ================================
// Coffee Hub - Checkout
// ================================

let items = [];

// Buy Now OR Cart
const buyNow = JSON.parse(localStorage.getItem("buyNow"));
const cart = JSON.parse(localStorage.getItem("cart")) || [];

if (buyNow && buyNow.length > 0) {
    items = buyNow;
} else {
    items = cart;
}

const orderItems = document.getElementById("orderItems");
const checkoutTotal = document.getElementById("checkoutTotal");
function syncHeaderAndUserDetails() {
    // 1. Update Cart Count
    const cartCountSpan = document.getElementById("cartCount");
    let totalItems = 0;
    
    cart.forEach(item => {
        totalItems += (item.quantity || 1);
    });

    if (cartCountSpan) {
        cartCountSpan.innerText = totalItems;
    }

    // 2. Auto-fill Input Fields from loggedInUser
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (loggedInUser) {
        const nameInput = document.getElementById("name");
        const phoneInput = document.getElementById("phone");
        const emailInput = document.getElementById("email");

        if (nameInput && !nameInput.value) nameInput.value = loggedInUser.name || "";
        if (phoneInput && !phoneInput.value) phoneInput.value = loggedInUser.phone || "";
        if (emailInput && !emailInput.value) emailInput.value = loggedInUser.email || "";
    }
}


// Get Selected Offer
const offer = localStorage.getItem("offer");

// Student ID Upload Section
const studentProofSection = document.getElementById("studentProofSection");

if (studentProofSection) {
    if (offer === "student") {
        studentProofSection.style.display = "block";
    } else {
        studentProofSection.style.display = "none";
    }
}

// Offer Message
const offerMessage = document.getElementById("offerMessage");

if (offerMessage) {
    if (offer === "bogo") {
        let totalQuantity = 0;
        items.forEach(item => {
            totalQuantity += item.quantity;
        });
        if (totalQuantity >= 2) {
            offerMessage.innerHTML = "<p style='color:green;font-weight:bold;'>🎉 Buy 1 Get 1 Free Applied (Cheapest item free)</p>";
        } else {
            offerMessage.innerHTML = "<p style='color:orange;font-weight:bold;'>🎉 Buy 1 Get 1 claimed! Add at least 2 items to apply discount.</p>";
        }
    } else {
        switch (offer) {
            case "student":
                offerMessage.innerHTML = "<p style='color:green;font-weight:bold;'>🎓 Student Discount (20% OFF) Applied</p>";
                break;
            case "happy":
                offerMessage.innerHTML = "<p style='color:green;font-weight:bold;'>⏰ Happy Hours (₹50 OFF) Applied</p>";
                break;
            default:
                offerMessage.innerHTML = "";
        }
    }
}

// Require login before checking out
if (typeof requireLogin === "function") {
    requireLogin();
}

syncHeaderAndUserDetails();
displayOrder();

// ================================
// Display Order Summary
// ================================

function displayOrder() {
    if (!orderItems) return;
    
    orderItems.innerHTML = "";
    let total = 0;

    items.forEach(item => {
        let itemTotal = item.price * item.quantity;
        total += itemTotal;

        orderItems.innerHTML += `
        <div class="summary-item">
            <span>
                ${item.name} (${item.quantity} × ₹${item.price})
            </span>
            <span>
                ₹${itemTotal}
            </span>
        </div>
        `;
    });

    // Apply Offers
    if (offer === "student") {
        total = total - (total * 0.20);
    } else if (offer === "happy") {
        total = total - 50;
        if (total < 0) total = 0;
    } else if (offer === "bogo") {
        let totalQuantity = 0;
        let cheapest = Infinity;
        items.forEach(item => {
            totalQuantity += item.quantity;
            if (item.price < cheapest) {
                cheapest = item.price;
            }
        });
        if (totalQuantity >= 2) {
            total = total - cheapest;
        }
    }

    if (checkoutTotal) {
        checkoutTotal.innerText = total.toFixed(0);
    }
}

// ================================
// Place Order
// ================================
const placeOrderBtn = document.getElementById("placeOrderBtn");

if (placeOrderBtn) {
    placeOrderBtn.addEventListener("click", function () {
        let name = document.getElementById("name").value.trim();
        let phone = document.getElementById("phone").value.trim();
        let email = document.getElementById("email").value.trim();
        let address = document.getElementById("address").value.trim();
        const studentProof = document.getElementById("studentProof");

        if (offer === "student" && studentProof && studentProof.files.length === 0) {
            alert("Please upload your Student ID.");
            return;
        }

        if (!name || !phone || !email || !address) {
            alert("Please fill all details.");
            return;
        }

        let orderId = "CH" + Math.floor(Math.random() * 1000000);
        localStorage.setItem("orderId", orderId);

        localStorage.removeItem("cart");
        localStorage.removeItem("buyNow");
        localStorage.removeItem("offer");

        window.location.href = "success.html";
    });
}