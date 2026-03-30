// -- ANIMACIÓN SCROLL --
const elementos = document.querySelectorAll('.animacionScroll');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target); //Dejamos de observar cuando ya es visible
    }
  });
}, { threshold: 0.15 });

elementos.forEach(el => observer.observe(el));