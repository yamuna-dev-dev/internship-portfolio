
// =====================================
// YAMUNA'S PERSONAL PORTFOLIO
// JAVASCRIPT
// =====================================


// 1. MOBILE NAVIGATION MENU

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.textContent = isOpen ? "✕" : "☰";

});


// Close mobile menu after clicking a navigation link

const navigationItems = document.querySelectorAll(".nav-links a");

navigationItems.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰";

    });

});


// 2. CONTACT FORM VALIDATION

const contactForm = document.getElementById("contactForm");

const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function (event) {

    // Prevent the page from refreshing
    event.preventDefault();

    // Get visitor details
    const visitorName =
        document.getElementById("visitorName").value.trim();

    const visitorEmail =
        document.getElementById("visitorEmail").value.trim();

    const visitorMessage =
        document.getElementById("visitorMessage").value.trim();


    // Check empty fields
    if (
        visitorName === "" ||
        visitorEmail === "" ||
        visitorMessage === ""
    ) {

        formMessage.textContent =
            "Please fill in all the fields.";

        return;

    }


    // Check email format
    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(visitorEmail)) {

        formMessage.textContent =
            "Please enter a valid email address.";

        return;

    }


    // Display success message
    formMessage.textContent =
        "Thank you, " + visitorName +
        "! Your details have been validated successfully.";

    // Clear the form
    contactForm.reset();

});
