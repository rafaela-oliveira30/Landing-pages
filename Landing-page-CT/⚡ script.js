// SCROLL SUAVE AUTOMÁTICO
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();

    document.querySelector(this.getAttribute("href"))
      .scrollIntoView({
        behavior: "smooth"
      });
  });
});


// HEADER TRANSPARENTE AO ROLAR
const header = document.querySelector(".header");

window.addEventListener("scroll", () => {
  if (window.scrollY > 80) {
    header.style.background = "rgba(255,255,255,0.95)";
    header.style.backdropFilter = "blur(10px)";
    header.style.boxShadow = "0 5px 20px rgba(0,0,0,0.05)";
  } else {
    header.style.background = "transparent";
    header.style.boxShadow = "none";
  }
});


// REVEAL ANIMATION
const reveals = document.querySelectorAll(".card, .highlight, .contact");

window.addEventListener("scroll", () => {
  reveals.forEach(el => {
    const windowHeight = window.innerHeight;
    const elementTop = el.getBoundingClientRect().top;

    if (elementTop < windowHeight - 100) {
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    }
  });
});