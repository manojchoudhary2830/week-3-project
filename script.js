console.log("Portfolio Loaded Successfully");

// ===========================
// DOM Elements
// ===========================

const form = document.querySelector("form");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const messageError = document.getElementById("messageError");

const themeToggle = document.getElementById("themeToggle");
const topBtn = document.getElementById("topBtn");
const charCounter = document.getElementById("charCounter");

// ===========================
// Reusable Functions
// ===========================

function showError(element, message) {
    element.textContent = message;
    element.style.color = "red";
}

function clearError(element) {
    element.textContent = "";
}

function validateEmail(email) {
    const regex =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return regex.test(email);
}

// ===========================
// Real-Time Validation
// ===========================

nameInput.addEventListener("input", () => {
    if (nameInput.value.trim().length < 3) {
        showError(
            nameError,
            "Name must contain at least 3 characters"
        );
    } else {
        clearError(nameError);
    }
});

emailInput.addEventListener("input", () => {
    if (!validateEmail(emailInput.value)) {
        showError(
            emailError,
            "Enter a valid email address"
        );
    } else {
        clearError(emailError);
    }
});

messageInput.addEventListener("input", () => {

    charCounter.textContent =
        `${messageInput.value.length} / 2045 characters`;

    if (messageInput.value.trim().length < 10) {
        showError(
            messageError,
            "Message should contain at least 10 characters"
        );
    } else {
        clearError(messageError);
    }
});

// ===========================
// Form Submission Validation
// ===========================

form.addEventListener("submit", (e) => {

    let valid = true;

    if (nameInput.value.trim().length < 3) {
        valid = false;
        showError(nameError, "Invalid name");
    }

    if (!validateEmail(emailInput.value)) {
        valid = false;
        showError(emailError, "Invalid email");
    }

    if (messageInput.value.trim().length < 10) {
        valid = false;
        showError(
            messageError,
            "Message too short"
        );
    }

    if (!valid) {
        e.preventDefault();
    }
});

// ===========================
// Dark Mode
// ===========================

function applyTheme(theme) {
    document.body.classList.toggle(
        "dark-mode",
        theme === "dark"
    );

    themeToggle.textContent =
        theme === "dark"
        ? "☀️ Light Mode"
        : "🌙 Dark Mode";
}

const savedTheme =
    localStorage.getItem("theme") || "light";

applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {

    const current =
        document.body.classList.contains("dark-mode")
        ? "light"
        : "dark";

    localStorage.setItem("theme", current);

    applyTheme(current);
});

// ===========================
// Scroll To Top Button
// ===========================

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    }
    else {
        topBtn.style.display = "none";
    }
});

topBtn.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// ===========================
// Interactive Skill Cards
// ===========================

const cards =
    document.querySelectorAll(".card");

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {
        card.style.transform =
            "translateY(-10px)";
        card.style.transition =
            "0.3s";
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform =
            "translateY(0px)";
    });

});

// ===========================
// Dynamic Year Update
// ===========================

const footer =
    document.querySelector("footer p");

footer.innerHTML =
`© ${new Date().getFullYear()} Manoj Kumar |
Portfolio Website`;