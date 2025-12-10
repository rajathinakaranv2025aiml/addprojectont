// Mobile menu toggle
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});

// "Join Now" button scrolls to Contact section
const joinNowBtn = document.getElementById("joinNowBtn");
const contactSection = document.getElementById("contact");

joinNowBtn.addEventListener("click", () => {
    contactSection.scrollIntoView({ behavior: "smooth" });
});
