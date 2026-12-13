
 // =======================================
 // 1. PORTFOLIO INTERFACE NAVIGATION
 // =======================================

const portfolio = document.querySelector("#portfolio-content");
const formView = document.querySelector("#form-view");
const registrationForm = document.querySelector("#registration-form");
const backButton = document.querySelector("#back-to-portfolio");

// Main interfaces.
// Data, Motivation and Contact are inside Details.
const pageIds = [
    "list_section",
    "achievement_highlights",
    "skills_section",
    "achievements_section"
];

const pages = pageIds
    .map(function(id) {
        return document.getElementById(id);
    })
    .filter(Boolean);


// Add Back to Dashboard buttons to separate interfaces.
pages.forEach(function(page, index) {

    if (index === 0) return;

    const back = document.createElement("button");

    back.type = "button";
    back.className = "section-back-button";
    back.textContent = "← Back to Dashboard";

    back.addEventListener("click", function() {
        showPage("list_section");
    });

    page.prepend(back);
});


// Close navigation menu.
function closeMenu() {

    const menu = document.querySelector("#nav-menu");
    const menuButton = document.querySelector("#menu-toggle");

    if (menu) {
        menu.classList.remove("active");
    }

    if (menuButton) {
        menuButton.setAttribute("aria-expanded", "false");
    }
}


// Display selected interface.
function showPage(selectedId) {

    pages.forEach(function(page) {
        page.style.display = "none";
    });

    const selectedPage = document.getElementById(selectedId);

    if (selectedPage && pageIds.includes(selectedId)) {
        selectedPage.style.display = "block";
    }

    closeMenu();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// Return to Details/Home.
function showPortfolioHome() {

    if (formView) {
        formView.classList.remove("active");
    }

    if (portfolio) {
        portfolio.style.display = "block";
    }

    showPage("list_section");
}


// Open the website on Details.
if (portfolio) {
    portfolio.style.display = "block";
}

showPage("list_section");


// =======================================
// 2. NAVIGATION MENU
// =======================================

const menuButton = document.querySelector("#menu-toggle");
const menu = document.querySelector("#nav-menu");

if (menuButton && menu) {

    menuButton.addEventListener("click", function(event) {

        event.stopPropagation();

        menu.classList.toggle("active");

        menuButton.setAttribute(
            "aria-expanded",
            menu.classList.contains("active") ? "true" : "false"
        );
    });


    menu.querySelectorAll("a").forEach(function(link) {

        link.addEventListener("click", function(event) {

            // Registration Form.
            if (link.id === "open-form") {

                event.preventDefault();

                if (portfolio) {
                    portfolio.style.display = "none";
                }

                if (formView) {
                    formView.classList.add("active");
                }

                closeMenu();

                window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                });

                return;
            }


            const target = link.getAttribute("href");

            if (target && target.startsWith("#")) {

                const pageId = target.substring(1);


                // Data, Motivation and Contact
                // are subsections inside Details.

                if (
                    pageId === "table_dir" ||
                    pageId === "motivation_section" ||
                    pageId === "contact_me"
                ) {

                    event.preventDefault();

                    showPage("list_section");

                    requestAnimationFrame(function() {

                        const targetSection =
                            document.getElementById(pageId);

                        if (targetSection) {

                            targetSection.scrollIntoView({
                                behavior: "smooth",
                                block: "start"
                            });
                        }
                    });

                    return;
                }


                // Open other independent interfaces.
                if (pageIds.includes(pageId)) {

                    event.preventDefault();

                    showPage(pageId);
                }
            }
        });
    });


    // Close menu when clicking outside.
    document.addEventListener("click", function(event) {

        if (!event.target.closest(".menu-container")) {
            closeMenu();
        }
    });
}


// Logo/Home navigation.
document.querySelectorAll(
    '.navbar a[href="#list_section"]'
).forEach(function(link) {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        showPage("list_section");
    });
});


// =======================================
// 3. REGISTRATION FORM
// =======================================

if (backButton) {

    backButton.addEventListener("click", function() {

        showPortfolioHome();
    });
}


if (registrationForm) {

    registrationForm.addEventListener("submit", function(event) {

        event.preventDefault();

        alert("Form submitted successfully!");

        registrationForm.reset();

        showPortfolioHome();
    });
}


// =======================================
// 4. REGISTRATION HEADING HOVER EFFECT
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
// 5. SUBMIT BUTTON HOVER EFFECT
// =======================================

const submitButton = document.querySelector(
    "#registration-form button[type='submit']"
);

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
// 6. ORDERED LIST HOVER EFFECT
// =======================================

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
// 7. CERTIFICATE IMAGE CLICK EVENTS
// =======================================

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
// 8. MOTIVATION BUTTON HOVER EFFECT
// =======================================

const motivationButton = document.querySelector("#next-line");

if (motivationButton) {

    motivationButton.addEventListener("mouseover", function() {

        motivationButton.textContent = "Click me!";

        motivationButton.style.color = "purple";

        motivationButton.style.backgroundColor = "yellow";
    });


    motivationButton.addEventListener("mouseout", function() {

        motivationButton.textContent = "Next Line";

        motivationButton.style.backgroundColor = "";

        motivationButton.style.color = "";
    });
}


// =======================================
// 9. MOTIVATIONAL QUOTES
// =======================================

const para = document.querySelector("#motivation-line");

const quotes = [

    "The only way to do great work is to love what you do. - Steve Jobs",

    "Don't watch the clock; do what it does. Keep going. - Sam Levenson",

    "The future belongs to those who believe in the beauty of their dreams. - Eleanor Roosevelt"
];

let quoteIndex = 0;


function displayQuote() {

    if (para) {

        para.textContent = quotes[quoteIndex];
    }
}


displayQuote();


if (motivationButton && para) {

    motivationButton.addEventListener("click", function() {

        quoteIndex++;

        if (quoteIndex >= quotes.length) {
            quoteIndex = 0;
        }

        displayQuote();
    });
}


// =======================================
// 10. AUTOMATIC SUBJECT CHANGING
// =======================================

const subjects = [

    "Cyber Security |",

    "Block Chain |",

    "Full Stack |",

    "Python |",

    "AIML |"
];

let subjectIndex = 0;

const subjectElement = document.querySelector(".subjects");


if (subjectElement) {

    subjectElement.textContent = subjects[subjectIndex];


    setInterval(function() {

        subjectIndex++;

        if (subjectIndex >= subjects.length) {
            subjectIndex = 0;
        }

        subjectElement.textContent = subjects[subjectIndex];

    }, 1000);
}
