/* =========================================
   SKYFONZE LTD WEBSITE JAVASCRIPT
========================================= */

/*
=========================================
MOBILE MENU TOGGLE
=========================================
*/

const menuToggle = document.querySelector(".menu-toggle");
const navbar = document.querySelector(".navbar");

/* Create mobile menu functionality */
menuToggle.addEventListener("click", () => {

    navbar.classList.toggle("mobile-active");

});


/*
=========================================
DYNAMIC MOBILE MENU STYLES
=========================================
*/

/* Create styles using JavaScript */
const mobileMenuStyles = document.createElement("style");

mobileMenuStyles.innerHTML = `
    
    .mobile-active {
        display: block !important;
        position: absolute;
        top: 80px;
        left: 0;
        width: 100%;
        background: white;
        padding: 30px;
        border-bottom: 1px solid #eeeeee;
        box-shadow: 0 10px 40px rgba(0,0,0,0.08);
    }

    .mobile-active .nav-links {
        flex-direction: column;
        gap: 24px;
    }

`;

document.head.appendChild(mobileMenuStyles);


/*
=========================================
PRODUCT SEARCH FUNCTIONALITY
=========================================
*/

const searchInput = document.querySelector(".search-input");

const productCards = document.querySelectorAll(".product-card");

/* Search products dynamically */
searchInput.addEventListener("keyup", (event) => {

    const searchValue = event.target.value.toLowerCase();

    productCards.forEach((card) => {

        const productName = card
            .querySelector("h3")
            .textContent
            .toLowerCase();

        if (productName.includes(searchValue)) {

            card.style.display = "block";

        } else {

            card.style.display = "none";

        }

    });

});


/*
=========================================
PRODUCT FILTER SYSTEM
=========================================
*/

const filterSelect = document.querySelector(".filter-select");

/* Filter products */
filterSelect.addEventListener("change", (event) => {

    const selectedValue = event.target.value.toLowerCase();

    productCards.forEach((card) => {

        const productName = card
            .querySelector("h3")
            .textContent
            .toLowerCase();

        /* Show all products */
        if (selectedValue === "all products") {

            card.style.display = "block";

        }

        /* iPhones */
        else if (
            selectedValue === "iphones" &&
            productName.includes("iphone")
        ) {

            card.style.display = "block";

        }

        /* MacBooks */
        else if (
            selectedValue === "macbooks" &&
            productName.includes("macbook")
        ) {

            card.style.display = "block";

        }

        /* Samsung */
        else if (
            selectedValue === "samsung" &&
            productName.includes("samsung")
        ) {

            card.style.display = "block";

        }

        /* Hide unmatched products */
        else {

            card.style.display = "none";

        }

    });

});


/*
=========================================
DARK / LIGHT MODE
=========================================
*/

/* Create dark mode button */
const darkModeButton = document.createElement("button");

darkModeButton.innerText = "🌙";

darkModeButton.classList.add("dark-mode-toggle");

/* Add button to body */
document.body.appendChild(darkModeButton);

/* Dark mode styles */
const darkModeStyles = document.createElement("style");

darkModeStyles.innerHTML = `

    .dark-mode-toggle {
        position: fixed;
        bottom: 90px;
        right: 20px;
        width: 55px;
        height: 55px;
        border-radius: 50%;
        border: none;
        background: #000000;
        color: white;
        font-size: 20px;
        cursor: pointer;
        z-index: 999;
        box-shadow: 0 10px 30px rgba(0,0,0,0.2);
    }

    .dark-theme {
        background-color: #0f0f0f;
        color: #ffffff;
    }

    .dark-theme .header {
        background-color: rgba(10,10,10,0.85);
        border-bottom: 1px solid #222222;
    }

    .dark-theme .logo,
    .dark-theme .nav-links a,
    .dark-theme h1,
    .dark-theme h2,
    .dark-theme h3,
    .dark-theme h4 {
        color: white;
    }

    .dark-theme .hero {
        background: linear-gradient(
            to bottom,
            #0f0f0f,
            #151515
        );
    }

    .dark-theme .product-card,
    .dark-theme .feature-card,
    .dark-theme .testimonial-card,
    .dark-theme .faq-item,
    .dark-theme .contact-info {
        background-color: #1b1b1b;
        border: 1px solid #2a2a2a;
    }

    .dark-theme p,
    .dark-theme .hero-description {
        color: #cccccc;
    }

`;

document.head.appendChild(darkModeStyles);

/* Toggle dark mode */
darkModeButton.addEventListener("click", () => {

    document.body.classList.toggle("dark-theme");

});


/*
=========================================
SCROLL REVEAL ANIMATIONS
=========================================
*/

/* Select all sections */
const revealElements = document.querySelectorAll(
    ".product-card, .feature-card, .testimonial-card, .faq-item"
);

/* Reveal animation function */
function revealOnScroll() {

    const triggerBottom = window.innerHeight * 0.85;

    revealElements.forEach((element) => {

        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < triggerBottom) {

            element.classList.add("show-reveal");

        }

    });

}

/* Add reveal styles */
const revealStyles = document.createElement("style");

revealStyles.innerHTML = `

    .product-card,
    .feature-card,
    .testimonial-card,
    .faq-item {
        opacity: 0;
        transform: translateY(50px);
        transition: all 0.7s ease;
    }

    .show-reveal {
        opacity: 1 !important;
        transform: translateY(0px) !important;
    }

`;

document.head.appendChild(revealStyles);

/* Run on scroll */
window.addEventListener("scroll", revealOnScroll);

/* Run once on page load */
revealOnScroll();


/*
=========================================
STICKY HEADER SHADOW EFFECT
=========================================
*/

const header = document.querySelector(".header");

/* Add shadow when scrolling */
window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.style.boxShadow =
            "0 10px 30px rgba(0,0,0,0.08)";

    } else {

        header.style.boxShadow = "none";

    }

});


/*
=========================================
FAQ ACCORDION IMPROVEMENTS
=========================================
*/

const faqItems = document.querySelectorAll(".faq-item");

/* Close other FAQ items automatically */
faqItems.forEach((item) => {

    item.addEventListener("toggle", () => {

        if (item.open) {

            faqItems.forEach((otherItem) => {

                if (otherItem !== item) {

                    otherItem.removeAttribute("open");

                }

            });

        }

    });

});


/*
=========================================
BUTTON RIPPLE EFFECT
=========================================
*/

const buttons = document.querySelectorAll(
    ".btn, .product-btn"
);

/* Add ripple interaction */
buttons.forEach((button) => {

    button.addEventListener("mouseenter", () => {

        button.style.transform = "scale(1.03)";

    });

    button.addEventListener("mouseleave", () => {

        button.style.transform = "scale(1)";

    });

});


/*
=========================================
PRELOADER SIMULATION
=========================================
*/

/* Create loading screen */
const loader = document.createElement("div");

loader.classList.add("loader");

/* Loader HTML */
loader.innerHTML = `
    <div class="loader-logo">
        SKYFONZE
    </div>
`;

/* Add loader */
document.body.appendChild(loader);

/* Loader styles */
const loaderStyles = document.createElement("style");

loaderStyles.innerHTML = `

    .loader {
        position: fixed;
        inset: 0;
        background: white;
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 9999;
        transition: opacity 0.6s ease;
    }

    .loader-logo {
        font-size: 32px;
        font-weight: 700;
        letter-spacing: 4px;
        animation: pulse 1.2s infinite;
    }

    @keyframes pulse {

        0% {
            opacity: 0.5;
            transform: scale(1);
        }

        50% {
            opacity: 1;
            transform: scale(1.08);
        }

        100% {
            opacity: 0.5;
            transform: scale(1);
        }

    }

`;

document.head.appendChild(loaderStyles);

/* Remove loader after page loads */
window.addEventListener("load", () => {

    setTimeout(() => {

        loader.style.opacity = "0";

        setTimeout(() => {

            loader.remove();

        }, 600);

    }, 1200);

});


/*
=========================================
CONSOLE BRANDING MESSAGE
=========================================
*/

console.log(
    "%c SKYFONZE LTD WEBSITE ACTIVE ",
    `
    background: black;
    color: white;
    padding: 10px 20px;
    font-size: 16px;
    border-radius: 10px;
    `
);
