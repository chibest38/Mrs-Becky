// Hamburger menu
const hamburger = document.getElementById("hamburger");
const nav = document.getElementById("nav");
const loginbtn = document.querySelector("#login-btn");
const login = document.querySelector(".login");
const signup = document.querySelector(".sign-up");
const showSignup = document.getElementById("show-signup");
const showLogin = document.getElementById("show-login");
const closeLogin = document.getElementById("close-login");
const closeSignup = document.getElementById("close-signup");

hamburger.addEventListener("click", () => {
  nav.classList.toggle("active");
  hamburger.classList.toggle("active"); 
});

// Show login
loginbtn.addEventListener("click", () => {
  login.classList.add("open");
  signup.classList.remove("open");
});

// Switch to signup
showSignup.addEventListener("click", (e) => {
  e.preventDefault();
  login.classList.remove("open");
  signup.classList.add("open");
});

// Switch back to login
showLogin.addEventListener("click", (e) => {
  e.preventDefault();
  signup.classList.remove("open");
  login.classList.add("open");
});

// Close login form
closeLogin.addEventListener("click", () => {
  login.classList.remove("open");
});

// Close signup form
closeSignup.addEventListener("click", () => {
  signup.classList.remove("open");
});

// Preloader
window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");
  preloader.classList.add("fade-out");

  // fully remove after animation
  setTimeout(() => {
    preloader.style.display = "none";
  }, 600);
});


// Initialize EmailJS
(function() {
  emailjs.init("YOUR_PUBLIC_KEY"); // Replace with your EmailJS Public Key
})();

const form = document.getElementById("contact-form");
const popup = document.getElementById("popup");
const popupContent = document.getElementById("popup-content");

function showPopup(message, type = "success") {
  popup.classList.remove("success", "error");
  popup.classList.add(type);
  popupContent.textContent = message;
  popup.style.display = "flex";

  setTimeout(() => {
    popup.style.display = "none";
  }, 3000); // Auto close in 3s
}

form.addEventListener("submit", function(event) {
  event.preventDefault();

  emailjs.sendForm("service_xxxxx", "template_yyyyy", this)
    .then(function() {
      showPopup("✅ Message sent successfully!", "success");
      form.reset();
    }, function(error) {
      console.error("EmailJS error:", error);
      showPopup("❌ Failed to send. Please try again.", "error");
    });
});


