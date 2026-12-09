
// =======================================
// 1. REGISTRATION FORM - SCREEN TRANSITION
// =======================================

let form = document.querySelector("#registration-form");

form.addEventListener("submit", function(event) {

    // Prevent the page from refreshing
    event.preventDefault();

    alert("Registration Successful! Welcome to my portfolio.");

    // Hide the welcome heading and registration form
    document.querySelectorAll(".first-screen").forEach(function(section) {
        section.style.display = "none";
    });

    // Display the complete portfolio
    let portfolio = document.querySelector("#portfolio-content");

    portfolio.classList.add("show-content");

    // Move to the beginning of the portfolio
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// DASHBOARD MENU


// GET DASHBOARD BUTTON AND MENU

let menuButton = document.querySelector("#menu-toggle");

let menu = document.querySelector("#nav-menu");


// OPEN AND CLOSE MENU

menuButton.addEventListener("click", function() {

    menu.classList.toggle("active");

});


// CLOSE MENU AFTER CLICKING A LINK

let links = document.querySelectorAll("#nav-menu a");

links.forEach(function(link) {

    link.addEventListener("click", function() {

        menu.classList.remove("active");

    });

});


// CLOSE MENU WHEN CLICKING OUTSIDE

document.addEventListener("click", function(event) {

    if (!event.target.closest(".menu-container")) {

        menu.classList.remove("active");

    }

});


// Close menu when clicking outside

document.addEventListener("click", function(event) {

    if (!event.target.closest(".menu-container")) {

        menuList.classList.remove("active");
        menuButton.setAttribute("aria-expanded", "false");

    }

});

// =======================================
// 2. REGISTRATION HEADING HOVER EFFECT
// =======================================

let heading = document.querySelector(".heading_register");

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


// =======================================
// 3. SUBMIT BUTTON HOVER EFFECT
// =======================================

let submitButton = document.querySelector("form button");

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


// =======================================
// 4. ORDERED LIST HOVER EFFECT
// =======================================

let ol = document.querySelector("#list_section .my_list");

// Store the original HTML
let oldText = ol.innerHTML;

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


// =======================================
// 5. ACHIEVEMENT IMAGE CLICK EVENTS
// =======================================

let achievementImages = document.querySelectorAll(
    ".achievement_images img"
);

let certificateLinks = [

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

        window.open(
            certificateLinks[index],
            "_blank",
            "noopener,noreferrer"
        );

    });
});


// =======================================
// 6. MOTIVATION BUTTON HOVER EFFECT
// =======================================

let button = document.querySelector("#next-line");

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


// =======================================
// 7. MOTIVATIONAL QUOTES
// =======================================

let para = document.querySelector("#motivation-line");

let quotes = [

    "The only way to do great work is to love what you do. - Steve Jobs",

    "Don't watch the clock; do what it does. Keep going. - Sam Levenson",

    "The future belongs to those who believe in the beauty of their dreams. - Eleanor Roosevelt"

];

let index = 0;


// Display the first quote automatically

function displayQuote() {

    para.textContent = quotes[index];

}

displayQuote();


// Display the next quote when clicking the button

button.addEventListener("click", function() {

    index++;

    if (index === quotes.length) {

        index = 0;

    }

    displayQuote();

});
let subject = ["Cyber Security |", "Block Chain | ", "Full Stack  |", "Python  |", "AIML  |"];

let indexs = 0;

setInterval(function () {
    document.querySelector(".subjects").innerText = subject[indexs];

    indexs++;

    if (indexs >= subject.length) {
        indexs= 0;
    }

}, 1000);