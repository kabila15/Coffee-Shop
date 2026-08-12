// ================================
// Coffee Hub - script.js
// ================================


// ================================
// WELCOME MESSAGE
// ================================

window.onload = function () {
    console.log("Welcome to Coffee Hub!");
};

// ================================
// LOGIN CHECK
// ================================

function isLoggedIn() {

    return localStorage.getItem("loggedInUser") !== null;

}


function requireLogin() {

    if (!isLoggedIn()) {

        alert("Please Login or Signup to continue.");

        window.location.href = "login.html";

        return false;

    }

    return true;

}

// ================================
// HIGHLIGHT ACTIVE NAVIGATION LINK
// ================================

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {
    try {
        const linkURL = new URL(link.href);
        const currentURL = new URL(window.location.href);
        
        const isMatch = linkURL.href === currentURL.href || 
                        (currentURL.pathname.endsWith("/") && linkURL.pathname.endsWith("/index.html") && currentURL.origin === linkURL.origin) ||
                        (linkURL.pathname.endsWith("/") && currentURL.pathname.endsWith("/index.html") && currentURL.origin === linkURL.origin);

        if (isMatch) {
            link.classList.add("active");
        }
    } catch (e) {
        if (link.href === window.location.href) {
            link.classList.add("active");
        }
    }
});


// ================================
// MOBILE NAVIGATION
// ================================

const navToggle = document.getElementById("navToggle");
const navLinksContainer = document.getElementById("navLinks");


if (navToggle && navLinksContainer) {

    navToggle.addEventListener("click", function (e) {

        e.stopPropagation();

        navLinksContainer.classList.toggle("active");


        const toggleIcon = navToggle.querySelector("i");

        if (toggleIcon) {

            if (navLinksContainer.classList.contains("active")) {

                toggleIcon.className = "fa-solid fa-xmark";

            } else {

                toggleIcon.className = "fa-solid fa-bars";

            }

        }

    });


    // Close menu when clicking outside

    document.addEventListener("click", function (e) {

        if (
            !navToggle.contains(e.target) &&
            !navLinksContainer.contains(e.target)
        ) {

            navLinksContainer.classList.remove("active");

            const toggleIcon = navToggle.querySelector("i");

            if (toggleIcon) {

                toggleIcon.className = "fa-solid fa-bars";

            }

        }

    });


    // Close menu on scroll

    window.addEventListener("scroll", function () {

        if (navLinksContainer.classList.contains("active")) {

            navLinksContainer.classList.remove("active");

            const toggleIcon = navToggle.querySelector("i");

            if (toggleIcon) {

                toggleIcon.className = "fa-solid fa-bars";

            }

        }

    });

}


// ================================
// SCROLL TO TOP BUTTON
// ================================

const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";

topBtn.id = "topBtn";

document.body.appendChild(topBtn);


// Show button while scrolling

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});


// Scroll to top

topBtn.addEventListener("click", function () {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


// ================================
// CARD HOVER ANIMATION
// ================================

const cards = document.querySelectorAll(".card");

cards.forEach(card => {

    card.addEventListener("mouseenter", function () {

        card.style.transform = "translateY(-10px)";

    });


    card.addEventListener("mouseleave", function () {

        card.style.transform = "translateY(0px)";

    });

});


// ================================
// BUTTON CLICK EFFECT
// ================================

const buttons = document.querySelectorAll(".btn");

buttons.forEach(button => {

    button.addEventListener("click", function () {

        button.style.transform = "scale(0.95)";


        setTimeout(() => {

            button.style.transform = "scale(1)";

        }, 150);

    });

});


// =====================================
// ORDER POPUP
// =====================================

if (document.getElementById("popup")) {

    const popup = document.getElementById("popup");

    const closeBtn = document.querySelector(".close");


    const popupImage =
        document.getElementById("popup-image");

    const popupName =
        document.getElementById("popup-name");

    const popupDescription =
        document.getElementById("popup-description");

    const popupPrice =
        document.getElementById("popup-price");


    const qty =
        document.getElementById("qty");


    const minus =
        document.getElementById("minus");

    const plus =
        document.getElementById("plus");


    const total =
        document.getElementById("total");

    const gst =
        document.getElementById("gst");


    const orderButtons =
        document.querySelectorAll(".order-btn");


    const cartBtn =
        document.getElementById("cartBtn");

    const buyBtn =
        document.getElementById("buyBtn");


    let quantity = 1;

    let basePrice = 0;

    let currentCoffee = {};


    // =====================================
    // OPEN ORDER POPUP
    // =====================================

    orderButtons.forEach(button => {

        button.addEventListener("click", () => {


            // Login check

            if (!requireLogin()) {

                return;

            }


            popup.style.display = "flex";


            popupImage.src =
                button.dataset.image;


            popupName.innerText =
                button.dataset.name;


            popupDescription.innerText =
                button.dataset.description;


            basePrice =
                Number(button.dataset.price);


            currentCoffee = {

                name: button.dataset.name,

                price: basePrice,

                image: button.dataset.image

            };


            popupPrice.innerText =
                basePrice;


            quantity = 1;

            qty.innerText = quantity;


            updateTotal();

        });

    });


    // =====================================
    // CLOSE POPUP
    // =====================================

    if (closeBtn) {

        closeBtn.onclick = function () {

            popup.style.display = "none";

        };

    }


    // =====================================
    // CLOSE POPUP OUTSIDE CLICK
    // =====================================

    window.addEventListener("click", function (e) {

        if (e.target === popup) {

            popup.style.display = "none";

        }

    });


    // =====================================
    // INCREASE QUANTITY
    // =====================================

    if (plus) {

        plus.onclick = function () {

            quantity++;

            qty.innerText = quantity;

            updateTotal();

        };

    }


    // =====================================
    // DECREASE QUANTITY
    // =====================================

    if (minus) {

        minus.onclick = function () {

            if (quantity > 1) {

                quantity--;

                qty.innerText = quantity;

                updateTotal();

            }

        };

    }


    // =====================================
    // UPDATE TOTAL
    // =====================================

    function updateTotal() {

        let subtotal =
            basePrice * quantity;


        let gstAmount =
            subtotal * 0.05;


        let finalTotal =
            subtotal + gstAmount;


        popupPrice.innerText =
            subtotal.toFixed(0);


        gst.innerText =
            gstAmount.toFixed(0);


        total.innerText =
            finalTotal.toFixed(0);

    }


    // =====================================
    // ADD TO CART
    // =====================================

    if (cartBtn) {

        cartBtn.addEventListener("click", () => {


            if (!requireLogin()) {

                return;

            }


            let cart =
                JSON.parse(
                    localStorage.getItem("cart")
                ) || [];


            let product =
                getCurrentProduct();


            cart.push(product);


            localStorage.setItem(
                "cart",
                JSON.stringify(cart)
            );


            updateCartCount();


            popup.style.display = "none";


            alert("Added to Cart!");

        });

    }


    // =====================================
    // BUY NOW
    // =====================================

    if (buyBtn) {

        buyBtn.addEventListener("click", () => {


            if (!requireLogin()) {

                return;

            }


            let product =
                getCurrentProduct();


            localStorage.setItem(
                "buyNow",
                JSON.stringify([product])
            );


            window.location.href =
                "checkout.html";

        });

    }


    // =====================================
    // GET CURRENT PRODUCT
    // =====================================

    function getCurrentProduct() {

        return {

            name:
                popupName.innerText,

            image:
                popupImage.src,

            price:
                basePrice,

            quantity:
                quantity

        };

    }

}


// ================================
// CART COUNT UPDATE
// ================================

function updateCartCount() {

    let cart =
        JSON.parse(
            localStorage.getItem("cart")
        ) || [];


    let totalItems = 0;


    cart.forEach(item => {

        totalItems +=
            Number(item.quantity) || 0;

    });


    const cartCount =
        document.getElementById("cartCount");


    if (cartCount) {

        cartCount.innerText =
            totalItems;

    }

}


updateCartCount();


// ================================
// CLAIM OFFER
// ================================

const offerButtons =
    document.querySelectorAll(".offer-btn");


offerButtons.forEach(button => {

    button.addEventListener("click", function () {


        // Login check

        if (!requireLogin()) {

            return;

        }


        const selectedOffer =
            button.dataset.offer;


        // =====================================
        // HAPPY HOURS
        // =====================================

        if (selectedOffer === "happy") {


            const now = new Date();

            const hour =
                now.getHours();


            if (hour >= 16 && hour < 18) {


                localStorage.setItem(
                    "offer",
                    "happy"
                );


                alert(
                    "🎉 Happy Hours Offer Claimed!"
                );


                window.location.href =
                    "menu.html";


            } else {


                alert(
                    "⏰ Happy Hours is available only from 4:00 PM to 6:00 PM."
                );

            }


            return;

        }


        // =====================================
        // OTHER OFFERS
        // =====================================

        localStorage.setItem(
            "offer",
            selectedOffer
        );


        alert(
            "Offer Claimed Successfully!"
        );


        window.location.href =
            "menu.html";

    });

});


// =====================================
// MENU SEARCH + CATEGORY FILTER
// =====================================

const menuSearch =
    document.getElementById("menuSearch");


const categoryButtons =
    document.querySelectorAll(".category-btn");


const menuCategories =
    document.querySelectorAll(".menu-category");


let selectedCategory = "all";


// =====================================
// CATEGORY BUTTON CLICK
// =====================================

categoryButtons.forEach(button => {

    button.addEventListener("click", function () {


        // Remove active

        categoryButtons.forEach(btn => {

            btn.classList.remove("active");

        });


        // Add active

        this.classList.add("active");


        // Selected category

        selectedCategory =
            this.dataset.category;


        filterProducts();

    });

});


// =====================================
// SEARCH
// =====================================

if (menuSearch) {

    menuSearch.addEventListener(
        "input",
        function () {

            filterProducts();

        }
    );

}


// =====================================
// FILTER PRODUCTS
// =====================================

function filterProducts() {


    // Search text

    const searchText =
        menuSearch
            ? menuSearch.value.trim().toLowerCase()
            : "";


    menuCategories.forEach(category => {


        const categoryName =
            category.dataset.category;


        const cards =
            category.querySelectorAll(".card");


        let visibleProducts = 0;


        cards.forEach(card => {


            // =================================
            // PRODUCT NAME
            // =================================

            const nameElement =
                card.querySelector("h3");


            const productName =
                nameElement
                    ? nameElement.innerText
                        .trim()
                        .toLowerCase()
                    : "";


            // =================================
            // CATEGORY MATCH
            // =================================

            const categoryMatch =
                selectedCategory === "all" ||
                categoryName === selectedCategory;


            // =================================
            // SEARCH MATCH
            // ONLY PRODUCT NAME
            // =================================

            const searchMatch =
                productName.includes(searchText);


            // =================================
            // FINAL MATCH
            // =================================

            if (
                categoryMatch &&
                searchMatch
            ) {

                card.style.display = "";

                visibleProducts++;

            } else {

                card.style.display = "none";

            }

        });


        // =================================
        // SHOW / HIDE CATEGORY
        // =================================

        if (visibleProducts > 0) {

            category.style.display = "";

        } else {

            category.style.display = "none";

        }

    });

}


// =====================================
// INITIAL FILTER
// =====================================

if (menuCategories.length > 0) {

    filterProducts();

}