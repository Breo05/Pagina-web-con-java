const btnModo = document.getElementById("modo");

btnModo.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  btnModo.textContent = document.body.classList.contains("dark") 
    ? "☀️ Modo claro" 
    : "🌙 Modo oscuro";
});

const elementos = document.querySelectorAll(".ok, .main, .imagen");

window.addEventListener("scroll", () => {
  const trigger = window.innerHeight * 0.8;
  elementos.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < trigger) {
      el.style.opacity = 1;
      el.style.transform = "translateY(0)";
    }
  });
});

// Estilos iniciales
elementos.forEach(el => {
  el.style.opacity = 0;
  el.style.transform = "translateY(50px)";
  el.style.transition = "all 0.6s ease-out";
});