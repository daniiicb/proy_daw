// -- SLIDER DE PRECIO ESTIMADO --
var slider = document.getElementById("precioEstimado");
var salida = document.getElementById("precio");

//Formateamos el número con separadores de miles 
function formatearPrecio(valor) {
  return parseInt(valor).toLocaleString('es-ES');
}

if (slider && salida) {
  salida.textContent = formatearPrecio(slider.value);
  slider.addEventListener("input", () => {
    salida.textContent = formatearPrecio(slider.value);
  });
}


// -- EFECTO DE ENTRADA BANNER CON JQUERY --
$(document).ready(function() {

  const $h1 = $("#bannerInicio h1");
  const $contenido = $("#bannerInfo p, #bannerInfo .boton");

  //Estado inicial de h1
  $h1.css({
    "opacity": "0",
    "transform": "scale(0.15)",
    "transition": "opacity 4s cubic-bezier(0.15, 1, 0.3, 1), transform 4s cubic-bezier(0.15, 1, 0.3, 1)"
  });

  //Estado inicial de p y botón
  $contenido.css({
    "opacity": "0",
    "transition": "opacity 1.5s"
  });

  //Zoom-in de h1
  setTimeout(() => {
    $h1.css({
      "opacity": "1",
      "transform": "scale(1)"
    });
  }, 300);

  //Fade-in de p y botón
  setTimeout(() => {
    $contenido.css("opacity", 1);

    setTimeout(() => {
      $contenido.css("transition", "all 0.4s ease");
    }, 1400);
  }, 1400);
});


// -- ANIMACIÓN DE ELEMENTOS AL HACER SCROLL --
const elementosAnimados = document.querySelectorAll('.animacionScroll');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

elementosAnimados.forEach(el => observer.observe(el));


// -- EVENTO FOCUS EN INPUTS --
document.querySelectorAll('#formularioContacto input[type="text"]').forEach(function(input) {
  input.addEventListener('focus', function() {
    this.style.borderBottom = '1px solid #b68d40';
  });

  input.addEventListener('blur', function() {
    this.style.borderBottom = '1px solid black';
  });
});