// =================================
// COFFEE HUB AUTHENTICATION
// =================================


// ================================
// SIGN UP
// ================================

const signupForm = document.getElementById("signupForm");

if (signupForm) {

    signupForm.addEventListener("submit", function (e) {

        e.preventDefault();


        const name =
            document.getElementById("signupName").value.trim();

        const email =
            document.getElementById("signupEmail").value.trim().toLowerCase();

        const phone =
            document.getElementById("signupPhone").value.trim();

        const password =
            document.getElementById("signupPassword").value;

        const confirmPassword =
            document.getElementById("confirmPassword").value;


        // Check password

        if (password !== confirmPassword) {

            alert("Passwords do not match!");

            return;

        }


        // Get existing users

        let users =
            JSON.parse(localStorage.getItem("users")) || [];


        // Check existing email

        const existingUser =
            users.find(user => user.email === email);


        if (existingUser) {

            alert("This email is already registered!");

            return;

        }


        // Create user

        const newUser = {

            name: name,

            email: email,

            phone: phone,

            password: password

        };


        // Save user

        users.push(newUser);

        localStorage.setItem(
            "users",
            JSON.stringify(users)
        );


        alert("Account created successfully!");


        // Go to login

        window.location.href = "login.html";

    });

}
// ================================
// LOGIN
// ================================

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const email =
            document.getElementById("loginEmail").value.trim().toLowerCase();

        const password =
            document.getElementById("loginPassword").value.trim();

        // Get users from localStorage

        const users =
            JSON.parse(localStorage.getItem("users")) || [];

        // Find user by email

        const user = users.find(function (user) {

            return user.email.trim().toLowerCase() === email;

        });

        // Account not found

        if (!user) {

            alert("Account not found. Please sign up first.");

            return;

        }

        // Password incorrect

        if (user.password.trim() !== password) {

            alert("Invalid email or password.");

            return;

        }

        // Login successful

        localStorage.setItem(
            "loggedInUser",
            JSON.stringify(user)
        );

        alert(
            "Welcome " + user.name + "! ☕"
        );

        // Go to home

        window.location.href = "index.html";

    });

}
// =================================
// UPDATE NAVBAR AUTH UI
// =================================

function updateAuthUI() {

    const loggedInUser =
        JSON.parse(localStorage.getItem("loggedInUser"));

    const authArea =
        document.getElementById("authArea");

    if (!authArea) {
        return;
    }

    // ===============================
    // USER LOGGED IN
    // ===============================

    if (loggedInUser) {

        authArea.innerHTML = `

            <a href="profile.html" class="profile-link">
                <i class="fa-solid fa-user"></i>
                ${loggedInUser.name}
            </a>

        `;

    }

    // ===============================
    // USER NOT LOGGED IN
    // ===============================

    else {

        authArea.innerHTML = `

            <a href="login.html">
                <i class="fa-solid fa-user"></i>
                Login
            </a>

        `;

    }
}


// Run when page loads

document.addEventListener(
    "DOMContentLoaded",
    updateAuthUI
);
// =================================
// SHOW / HIDE PASSWORD
// =================================

function togglePassword(inputId, iconId) {

    const passwordInput = document.getElementById(inputId);
    const toggleIcon = document.getElementById(iconId);

    if (passwordInput.type === "password") {

        passwordInput.type = "text";

        toggleIcon.classList.remove("fa-eye");
        toggleIcon.classList.add("fa-eye-slash");

    } else {

        passwordInput.type = "password";

        toggleIcon.classList.remove("fa-eye-slash");
        toggleIcon.classList.add("fa-eye");

    }
}