// -- CONFIGURACIÓN SWIPER --
document.querySelectorAll('.imagenTarjeta .swiper').forEach(swiperE => {
    const botonAnterior = swiperE.querySelector('.botonAnterior');
    const botonSiguiente = swiperE.querySelector('.botonSiguiente');
    const swiper = new Swiper(swiperE, {
        effect: 'fade',
        fadeEffect: {
            crossFade: true  //Evita que los slides se superpongan durante el fade
        },
        loop: true,
        speed: 600,
        preloadImages: false,
        lazy: {
            loadPrevNext: true  //Precarga solo el slide anterior y el siguiente
        },
         autoplay: {
            delay: 3500,
            disableOnInteraction: false
        }
    });

    botonAnterior.addEventListener('click', () => swiper.slidePrev());
    botonSiguiente.addEventListener('click', () => swiper.slideNext());
})


// -- ANIMACIÓN DE SCROLL - TARJETAS DE PROPIEDAD --
const elementosAnimados = document.querySelectorAll('.animacionScroll');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);  //Dejamos de observar una vez sea visible
    }
  });
}, { threshold: 0.15 });

elementosAnimados.forEach(el => observer.observe(el));