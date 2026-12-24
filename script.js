/* =====================================
   1. LANGUAGE SWITCHING
===================================== */

let currentLanguage = "en";

const languageBtn = document.getElementById("languageBtn");

function changeLanguage() {

    const isAmharic = currentLanguage === "am";

    document.querySelectorAll("[data-en][data-am]").forEach(function(element) {
        element.textContent = element.getAttribute("data-" + currentLanguage);
    });

    document.querySelectorAll("[data-placeholder-en][data-placeholder-am]")
        .forEach(function(element) {
            element.placeholder = element.getAttribute("data-placeholder-" + currentLanguage);
        });

    document.documentElement.lang = currentLanguage;
    document.body.classList.toggle("amharic", isAmharic);
    languageBtn.textContent = isAmharic ? "EN" : "አማ";

}

languageBtn.addEventListener("click", function() {
    currentLanguage = currentLanguage === "en" ? "am" : "en";
    changeLanguage();
});


/* =====================================
   2. MOBILE NAVIGATION
===================================== */

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function() {

    const isOpen = navLinks.classList.toggle("active");

    menuBtn.textContent = isOpen ? "✕" : "☰";
    menuBtn.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");

});

document.querySelectorAll(".nav-links a").forEach(function(link) {

    link.addEventListener("click", function() {
        navLinks.classList.remove("active");
        menuBtn.textContent = "☰";
        menuBtn.setAttribute("aria-label", "Open navigation");
    });

});


/* =====================================
   3. AUTOMATIC FOOTER YEAR
===================================== */

document.getElementById("year").textContent = new Date().getFullYear();


/* =====================================
   4. DARK / LIGHT MODE
===================================== */

const themeBtn = document.getElementById("themeBtn");

function setTheme(isDark) {
    document.body.classList.toggle("dark-mode", isDark);
    themeBtn.textContent = isDark ? "☀️" : "🌙";
    themeBtn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
}

setTheme(localStorage.getItem("portfolio-theme") === "dark");

themeBtn.addEventListener("click", function() {

    const isDark = !document.body.classList.contains("dark-mode");

    setTheme(isDark);
    localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");

});


/* =====================================
   5. CONTACT FORM (Web3Forms)
===================================== */

// Paste your Web3Forms access key between the quotes
const WEB3FORMS_KEY = "ab818407-cdc6-4a2e-98be-913ced01822a";

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const visitorName = document.getElementById("visitorName").value.trim();
    const visitorEmail = document.getElementById("visitorEmail").value.trim();
    const visitorMessage = document.getElementById("visitorMessage").value.trim();

    const formMessage = document.getElementById("formMessage");
    const sendBtn = contactForm.querySelector('button[type="submit"]');
    const isAmharic = currentLanguage === "am";

    if (!visitorName || !visitorEmail || !visitorMessage) {
        formMessage.textContent = isAmharic
            ? "እባክዎ ሁሉንም ቦታዎች ይሙሉ።"
            : "Please fill in all fields.";
        return;
    }

    sendBtn.disabled = true;
    formMessage.textContent = isAmharic ? "በመላክ ላይ..." : "Sending...";

    try {

        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify({
                access_key: WEB3FORMS_KEY,
                name: visitorName,
                email: visitorEmail,
                message: visitorMessage,
                subject: "Portfolio Contact from " + visitorName
            })
        });

        const data = await response.json();

        if (!data.success) {
            throw new Error(data.message || "Send failed");
        }

        formMessage.textContent = isAmharic
            ? "መልዕክትዎ ተልኳል። እናመሰግናለን!"
            : "Your message has been sent. Thank you!";
        contactForm.reset();

    } catch (error) {

        console.error(error);
        formMessage.textContent = (isAmharic ? "መልዕክቱ አልተላከም፦ " : "Message not sent: ")
            + error.message;

    } finally {

        sendBtn.disabled = false;

    }

});


/* =====================================
   6. BACK TO TOP BUTTON
===================================== */

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function() {
    backToTop.classList.toggle("show", window.scrollY > 350);
});

backToTop.addEventListener("click", function() {
    window.scrollTo({ top: 0, behavior: "smooth" });
});


/* =====================================
   7. PROFILE IMAGE FALLBACK
===================================== */

const profileImage = document.getElementById("profileImage");

function showInitials() {
    const circle = profileImage.parentElement;
    circle.style.background = "linear-gradient(135deg, #1685e8, #123d75)";
    circle.innerHTML =
        '<span style="color:white;font-size:75px;font-weight:bold;display:flex;align-items:center;justify-content:center;height:100%;">MA</span>';
}

profileImage.addEventListener("error", showInitials);

if (profileImage.complete && profileImage.naturalWidth === 0) {
    showInitials();
}


/* =====================================
   8. WEBSITE STARTUP MESSAGE
===================================== */

console.log("Madeshaw Abich Portfolio Website Loaded Successfully!");

