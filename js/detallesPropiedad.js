// -- CARGAMOS LAS PROPIEDADES DESDE XML CON XMLHttpRequest --

//Obtenemos el id de la propiedad desde la URL
const parametrosURL = new URLSearchParams(window.location.search);
const idPropiedad = parametrosURL.get('id') || '1';

//Creamos y lanzamos la petición XMLHttpRequest
const peticion = new XMLHttpRequest();
peticion.open('GET', '../datos/detallesPropiedad.xml', true);
peticion.send();

peticion.onreadystatechange = function() {

    //Comprobamos que la petición ha finalizado
    if (peticion.readyState === 4 && peticion.status === 200) {
        const docXML = peticion.responseXML;
        const listaPropiedades = docXML.getElementsByTagName('propiedad');

        //Buscamos la propiedad que coincide con el id de la URL
        let propiedadBuscada = null;
        for (let i = 0; i < listaPropiedades.length; i++) {
            if (listaPropiedades[i].getAttribute('id') === idPropiedad) {
                propiedadBuscada = listaPropiedades[i];
                break;
            }
        }

        if (!propiedadBuscada) {
            return;
        }

        //Extraemos los datos del nodo XML
        const titulo = propiedadBuscada.getElementsByTagName('titulo')[0].childNodes[0].nodeValue;
        const precio = propiedadBuscada.getElementsByTagName('precio')[0].childNodes[0].nodeValue;
        const preciom2 = propiedadBuscada.getElementsByTagName('preciom2')[0].childNodes[0].nodeValue;
        const descripcion = propiedadBuscada.getElementsByTagName('descripcion')[0].childNodes[0].nodeValue;
        const dormitorios = propiedadBuscada.getElementsByTagName('dormitorios')[0].childNodes[0].nodeValue;
        const banhos = propiedadBuscada.getElementsByTagName('banhos')[0].childNodes[0].nodeValue;
        const piscina = propiedadBuscada.getElementsByTagName('piscina')[0].childNodes[0].nodeValue;
        const m2 = propiedadBuscada.getElementsByTagName('m2')[0].childNodes[0].nodeValue;
        const tipoPropiedad = propiedadBuscada.getElementsByTagName('tipoPropiedad')[0].childNodes[0].nodeValue;
        const garaje = propiedadBuscada.getElementsByTagName('garaje')[0].childNodes[0].nodeValue;
        const terraza = propiedadBuscada.getElementsByTagName('terraza')[0].childNodes[0].nodeValue;
        const anhoConstruccion = propiedadBuscada.getElementsByTagName('anhoConstruccion')[0].childNodes[0].nodeValue;
        const vistas = propiedadBuscada.getElementsByTagName('vistas')[0].childNodes[0].nodeValue;
        const listaImagenes = propiedadBuscada.getElementsByTagName('imagen');

        //Actualizamos el título y precio de la cabecera
        document.querySelector('#cabeceraPropiedad h1').textContent = titulo;
        document.querySelector('#precio h2').innerHTML = `<strong>${precio} €</strong>`;
        document.querySelector('#preciom2').textContent = preciom2;

        //Actualizamos la descripción de la propiedad
        document.querySelector('#infoPropiedad p').textContent = descripcion;

        //Actualizamos las características de la propiedad
        const contenidoCaracteristicas = document.querySelector('#contenido');
        contenidoCaracteristicas.innerHTML = `
            <ul>
                <li><strong>Tipo:</strong> ${tipoPropiedad}</li>
                <li><strong>Dormitorios:</strong> ${dormitorios}</li>
                <li><strong>Baños:</strong> ${banhos}</li>
                <li><strong>Piscina:</strong> ${piscina === '1' ? 'Sí' : 'No'}</li>
                <li><strong>Superficie:</strong> ${m2} m²</li>
                <li><strong>Terraza:</strong> ${terraza} m²</li>
                <li><strong>Garaje:</strong> ${garaje}</li>
                <li><strong>Año de construcción:</strong> ${anhoConstruccion}</li>
                <li><strong>Vistas:</strong> ${vistas}</li>
            </ul>
        `;

        //Actualizamos el carrusel de imágenes
        const contenedorSlides = document.querySelector('.swiper-wrapper');
        contenedorSlides.innerHTML = '';

        for (let i = 0; i < listaImagenes.length; i++) {
            const rutaImagen = listaImagenes[i].childNodes[0].nodeValue;
            const nuevoSlide = document.createElement('div');
            nuevoSlide.classList.add('swiper-slide');
            nuevoSlide.innerHTML = `<img src="${rutaImagen}" alt="${titulo}" ${i > 0 ? 'loading="lazy"' : ''}>`;
            contenedorSlides.appendChild(nuevoSlide);
        }

        //Inicializamos el Swiper una vez cargadas las imágenes
        document.querySelectorAll('.imagenTarjeta .swiper').forEach(elementoSwiper => {
            const botonAnterior = elementoSwiper.querySelector('.botonAnterior');
            const botonSiguiente = elementoSwiper.querySelector('.botonSiguiente');
            
            const swiper = new Swiper(elementoSwiper, {
                effect: 'fade',
                fadeEffect: {
                    crossFade: true
                },
                loop: true,
                speed: 600,
                preloadImages: false,
                pagination: {
                    el: elementoSwiper.querySelector('.swiper-pagination'),
                    clickable: true
                },
                lazy: {
                    loadPrevNext: true
                },
                autoplay: {
                    delay: 3500,
                    disableOnInteraction: false
                }
            });

            elementoSwiper.style.visibility = 'visible';
            botonAnterior.addEventListener('click', () => swiper.slidePrev());
            botonSiguiente.addEventListener('click', () => swiper.slideNext());
        });
    }
};

// -- ANIMACIÓN DESPLIEGUE DETAILS --
const details = document.querySelector('details');
const summary = document.querySelector('summary');
const contenedorAnimado = document.querySelector('#contenidoWrapper');

summary.addEventListener('click', function(evento) {
    evento.preventDefault();

    if (!details.open) {
        details.open = true;
        contenedorAnimado.offsetHeight;
        requestAnimationFrame(() => {
            contenedorAnimado.classList.add('abierto');
            summary.classList.add('abierto');
        });
    } else {
        contenedorAnimado.classList.remove('abierto');
        summary.classList.remove('abierto');
        contenedorAnimado.addEventListener('transitionend', () => {
            details.open = false;
        }, { once: true });
    }
});