// Dark Mode
document.getElementById("themeToggle")
.addEventListener("click",()=>{
  document.body.classList.toggle("dark");
});

// Cursor personalizado
const cursor = document.querySelector(".cursor");
document.addEventListener("mousemove",e=>{
  cursor.style.left = e.clientX+"px";
  cursor.style.top = e.clientY+"px";
});

// Botão magnético
const magnets = document.querySelectorAll(".magnetic");
magnets.forEach(btn=>{
  btn.addEventListener("mousemove",e=>{
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width/2;
    const y = e.clientY - rect.top - rect.height/2;
    btn.style.transform = `translate(${x*0.2}px,${y*0.2}px)`;
  });
  btn.addEventListener("mouseleave",()=>{
    btn.style.transform = "translate(0,0)";
  });
});

// Scroll cinematográfico
const reveals = document.querySelectorAll(".section, .gallery, .contact");
window.addEventListener("scroll",()=>{
  reveals.forEach(el=>{
    const top = el.getBoundingClientRect().top;
    if(top < window.innerHeight - 100){
      el.style.opacity=1;
      el.style.transform="translateY(0)";
    }
  });
});

reveals.forEach(el=>{
  el.style.opacity=0;
  el.style.transform="translateY(80px)";
  el.style.transition="all 1.2s ease";
});