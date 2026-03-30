
// -- ANIMACIÓN SCROLL --
const elementos = document.querySelectorAll('.animacionScroll');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target); //Dejamos de observar cuando ya es visible
    }
  });
}, { threshold: 0.15 });

elementos.forEach(el => observer.observe(el));


// -- CONTADOR ANIMADO DE CIFRAS DESTACADAS --
function animarContador(elemento, destino, duracion, prefijo, sufijo) {
  const incremento = destino / (duracion / 16);
  let actual = 0;
  
  const timer = setInterval(() => {
    actual += incremento;
    if (actual >= destino) {
      actual = destino;
      clearInterval(timer);
      elemento.textContent = prefijo + Math.floor(actual).toLocaleString('es-ES') + sufijo;
      return;
    }
    elemento.textContent = Math.floor(actual).toLocaleString('es-ES');
  }, 16);
}


//Observa las cifras y lanza la animación cuando entran en pantalla
const cifras = document.querySelectorAll('.numero');
const observadorCifras = new IntersectionObserver((entries) => {
  
  entries.forEach(entry => {
    if (entry.isIntersecting && !entry.target.dataset.animado) {
      
      //Marcamos como animado para que no se repita
      entry.target.dataset.animado = 'true';

      const texto = entry.target.textContent;
      const numero = parseInt(texto.replace(/\D/g, ''));
      const prefijo = texto.startsWith('+') ? '+' : '';
      const sufijo = texto.endsWith('+') ? '+' : '';

      animarContador(entry.target, numero, 1500, prefijo, sufijo);
    }
  });
}, { threshold: 0.2 });

cifras.forEach(cifra => observadorCifras.observe(cifra));


//-- SWIPER PROPIEDADES DESTACADAS --
const swiperDestacadas = new Swiper('.swiperDestacadas', {
  loop: true,
  slidesPerView: 3,
  spaceBetween: 20,
  speed: 400,
  watchSlidesProgress: true,

  lazy: {
    loadPrevNext: true,  //Precarga el slide anterior y el siguiente
    loadPrevNextAmount: 1,
  },
  
  navigation: {
    prevEl: '.swiper-button-prev',
    nextEl: '.swiper-button-next',
  },

  breakpoints: {
    0: {
      slidesPerView: 1,
    },

    481: {
      slidesPerView: 2,
    },

    769: {
      slidesPerView: 3,
    }
  }
});