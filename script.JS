// Burger-Menü öffnen/schließen
const menuToggle = document.getElementById("menu-toggle");
const overlay = document.getElementById("overlay");
menuToggle.addEventListener("click", () => {
  overlay.style.width = overlay.style.width === "100%" ? "0" : "100%";
});
document.querySelectorAll(".overlay a").forEach(link => {
  link.addEventListener("click", () => overlay.style.width = "0");
});

// Scroll-Animation für Boxen
window.addEventListener("scroll", () => {
  const boxes = document.querySelectorAll(".glass-box");
  boxes.forEach(box => {
    const boxTop = box.getBoundingClientRect().top;
    if (boxTop < window.innerHeight - 50) {
      box.style.opacity = "1";
      box.style.transform = "translateY(0)";
    }
  });
});

// Newsletter-Formular
const newsletterForm = document.getElementById("newsletter-form");
newsletterForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = newsletterForm.querySelector('input[type="email"]').value;
  if(email) {
    window.location.href = "newsletter.html"; // Hier deine Webseite eintragen
  }
});
