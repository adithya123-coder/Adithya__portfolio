

// =======================================
// 1. PORTFOLIO AND FORM VIEW SWITCHING
// =======================================

const portfolio = document.querySelector("#portfolio-content");
const formView = document.querySelector("#form-view");

const openFormButton = document.querySelector("#open-form");
const backButton = document.querySelector("#back-to-portfolio");

const registrationForm = document.querySelector("#registration-form");


// OPEN REGISTRATION FORM

openFormButton.addEventListener("click", function(event) {

    event.preventDefault();

    portfolio.style.display = "none";

    formView.classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// BACK TO PORTFOLIO

backButton.addEventListener("click", function() {

    formView.classList.remove("active");

    portfolio.style.display = "block";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// FORM SUBMISSION

registrationForm.addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Form submitted successfully!");

    registrationForm.reset();

    formView.classList.remove("active");

    portfolio.style.display = "block";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});



// =======================================
// 2. DASHBOARD MENU
// =======================================

const menuButton = document.querySelector("#menu-toggle");
const menu = document.querySelector("#nav-menu");

if (menuButton && menu) {

    menuButton.addEventListener("click", function(event) {

        event.stopPropagation();

        menu.classList.toggle("active");

        menuButton.setAttribute(
            "aria-expanded",
            menu.classList.contains("active")
        );

    });

    // Close menu after clicking a link
    const links = document.querySelectorAll("#nav-menu a");

    links.forEach(function(link) {

        link.addEventListener("click", function() {

            menu.classList.remove("active");
            menuButton.setAttribute("aria-expanded", "false");

        });

    });

    // Close menu when clicking outside
    document.addEventListener("click", function(event) {

        if (!event.target.closest(".menu-container")) {

            menu.classList.remove("active");
            menuButton.setAttribute("aria-expanded", "false");

        }

    });

}


// =======================================
// 3. REGISTRATION HEADING HOVER EFFECT
// =======================================

const heading = document.querySelector(".heading_register");

if (heading) {

    heading.addEventListener("mouseover", function() {

        heading.textContent = "Hello my friend!";
        heading.style.backgroundColor = "yellow";
        heading.style.color = "purple";

    });

    heading.addEventListener("mouseout", function() {

        heading.textContent = "Registration Form";
        heading.style.backgroundColor = "";
        heading.style.color = "";

    });

}


// =======================================
// 4. SUBMIT BUTTON HOVER EFFECT
// =======================================

const submitButton = document.querySelector("form button");

if (submitButton) {

    submitButton.addEventListener("mouseover", function() {

        submitButton.textContent = "Click me!";
        submitButton.style.color = "purple";
        submitButton.style.backgroundColor = "yellow";

    });

    submitButton.addEventListener("mouseout", function() {

        submitButton.textContent = "Submit";
        submitButton.style.backgroundColor = "";
        submitButton.style.color = "";

    });

}


// =======================================
// 5. ORDERED LIST HOVER EFFECT
// =======================================

// Check whether the list exists before accessing it

const ol = document.querySelector("#list_section .my_list");

if (ol) {

    const oldText = ol.innerHTML;

    ol.addEventListener("mouseover", function() {

        ol.textContent = "Thank you for watching";

        ol.style.textAlign = "center";
        ol.style.fontSize = "32px";
        ol.style.fontWeight = "bold";
        ol.style.width = "min(90%, 400px)";

    });

    ol.addEventListener("mouseout", function() {

        ol.innerHTML = oldText;

        ol.style.textAlign = "";
        ol.style.fontSize = "";
        ol.style.fontWeight = "";
        ol.style.width = "";

    });

}


// =======================================
// 6. CERTIFICATE IMAGE CLICK EVENTS
// =======================================

// Your current HTML uses certificate_images,
// not achievement_images.

const achievementImages = document.querySelectorAll(
    ".certificate_images img"
);

const certificateLinks = [

    "https://www.linkedin.com/feed/update/urn:li:activity:7519597200826413056/",

    "https://www.linkedin.com/feed/update/urn:li:activity:7524680703972732928/",

    "https://lnkd.in/p/d_M57q53",

    "https://www.linkedin.com/posts/sai-adithya-godavarthi-313057320_smartindiahackathon-sih2026-innovation-share-7515100357145001985-v3KA/",

    "https://www.linkedin.com/posts/sai-adithya-godavarthi-313057320_artificialintelligence-ai-jioinstitute-share-7511795983056437249-N0J1/",

    "https://lnkd.in/p/dG4hvXV9",

    "https://lnkd.in/p/d5u5a7_s",

    "https://lnkd.in/p/dHHGRAEE"

];

achievementImages.forEach(function(image, index) {

    image.addEventListener("click", function() {

        if (certificateLinks[index]) {

            window.open(
                certificateLinks[index],
                "_blank",
                "noopener,noreferrer"
            );

        }

    });

});


// =======================================
// 7. MOTIVATION BUTTON HOVER EFFECT
// =======================================

const button = document.querySelector("#next-line");

if (button) {

    button.addEventListener("mouseover", function() {

        button.textContent = "Click me!";
        button.style.color = "purple";
        button.style.backgroundColor = "yellow";

    });

    button.addEventListener("mouseout", function() {

        button.textContent = "Next Line";
        button.style.backgroundColor = "";
        button.style.color = "";

    });

}


// =======================================
// 8. MOTIVATIONAL QUOTES
// =======================================

const para = document.querySelector("#motivation-line");

const quotes = [

    "The only way to do great work is to love what you do. - Steve Jobs",

    "Don't watch the clock; do what it does. Keep going. - Sam Levenson",

    "The future belongs to those who believe in the beauty of their dreams. - Eleanor Roosevelt"

];

let index = 0;

function displayQuote() {

    if (para) {
        para.textContent = quotes[index];
    }

}

// Display the first quote automatically
displayQuote();

// Display the next quote when clicking the button

if (button && para) {

    button.addEventListener("click", function() {

        index++;

        if (index >= quotes.length) {
            index = 0;
        }

        displayQuote();

    });

}


// =======================================
// 9. AUTOMATIC SUBJECT CHANGING
// =======================================

const subject = [
    "Cyber Security |",
    "Block Chain |",
    "Full Stack |",
    "Python |",
    "AIML |"
];

let indexs = 0;

const subjectElement = document.querySelector(".subjects");

if (subjectElement) {

    // Display the first subject immediately
    subjectElement.textContent = subject[indexs];

    setInterval(function() {

        indexs++;

        if (indexs >= subject.length) {
            indexs = 0;
        }

        subjectElement.textContent = subject[indexs];

    }, 1000);

}
