// Scroll-Animation für Glasboxen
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

// Startzustand
document.querySelectorAll(".glass-box").forEach(box => {
  box.style.opacity = "0";
  box.style.transform = "translateY(50px)";
  box.style.transition = "all 0.8s ease-out";
});