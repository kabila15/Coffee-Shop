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

// Get Selected Offer
const offer = localStorage.getItem("offer");

// Student ID Upload Section
const studentProofSection = document.getElementById("studentProofSection");

if (offer === "student") {
    studentProofSection.style.display = "block";
} else {
    studentProofSection.style.display = "none";
}

// Offer Message
const offerMessage = document.getElementById("offerMessage");

switch (offer) {

    case "bogo":
        offerMessage.innerHTML =
        "<p style='color:green;font-weight:bold;'>🎉 Buy 1 Get 1 Offer Applied</p>";
        break;

    case "student":
        offerMessage.innerHTML =
        "<p style='color:green;font-weight:bold;'>🎓 Student Discount (20% OFF)</p>";
        break;

    case "happy":
        offerMessage.innerHTML =
        "<p style='color:green;font-weight:bold;'>⏰ Happy Hours (₹50 OFF)</p>";
        break;

    default:
        offerMessage.innerHTML = "";
}
displayOrder();

// ================================
// Display Order Summary
// ================================

function displayOrder() {

    orderItems.innerHTML = "";

    let total = 0;

    items.forEach(item => {

        let itemTotal = item.price * item.quantity;

        total += itemTotal;

        orderItems.innerHTML += `

        <div class="summary-item">

            <span>
                ${item.name}
                (${item.quantity} × ₹${item.price})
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

}
else if (offer === "happy") {

    total = total - 50;

    if (total < 0) {
        total = 0;
    }

}
else if (offer === "bogo") {

    if (items.length >= 2) {

        // Find Cheapest Coffee
        let cheapest = items[0].price;

        items.forEach(item => {

            if (item.price < cheapest) {
                cheapest = item.price;
            }

        });

        total = total - cheapest;

    }

}

checkoutTotal.innerText = total.toFixed(0);

}

// ================================
// Place Order
// ================================
document.getElementById("placeOrderBtn").addEventListener("click", function () {

    let name = document.getElementById("name").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let email = document.getElementById("email").value.trim();
    let address = document.getElementById("address").value.trim();
    const studentProof =
document.getElementById("studentProof");

    if (!name || !phone || !email || !address) {
        if(
offer=="student"
&&
studentProof.files.length==0
){

    alert("Please upload your Student ID.");

    return;

}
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