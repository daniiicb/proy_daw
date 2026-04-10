// -- MOSTRAR SECCIÓN DEL MENÚ LATERAL --
function mostrarSeccion(id, enlace) {
  
    document.getElementById('informacionCuenta').classList.remove('visible');
    document.getElementById('compras').classList.remove('visible');
    document.getElementById('ventas').classList.remove('visible');
    document.querySelectorAll('main nav a').forEach(a => a.classList.remove('activo'));
    document.getElementById(id).classList.add('visible');
    enlace.classList.add('activo');
}

// -- CARGAMOS LOS DATOS DE LAS SECCIONES DESDE JSON CON API FETCH
fetch('../datos/usuario.json')
    .then(respuesta => respuesta.json())
    .then(datosUsuario => {

        //Rellenamos el formulario de Mi cuenta
        const cuenta = datosUsuario.cuenta;
        document.getElementById('nombre').value = cuenta.nombre;
        document.getElementById('apellidos').value = cuenta.apellidos;
        document.getElementById('email').value = cuenta.email;
        document.getElementById('telefono').value = cuenta.telefono;

        //Generamos las tarjetas de las secciones Mis compras y Mis ventas
        const seccionCompras = document.getElementById('compras');
        const tituloCompras = seccionCompras.querySelector('h2');
        seccionCompras.innerHTML = '';
        seccionCompras.appendChild(tituloCompras);

        datosUsuario.compras.forEach(propiedad => {
            const tarjeta = crearTarjeta(propiedad, 'compra');
            seccionCompras.appendChild(tarjeta);
        });

        const seccionVentas = document.getElementById('ventas');
        const tituloVentas = seccionVentas.querySelector('h2');
        seccionVentas.innerHTML = '';
        seccionVentas.appendChild(tituloVentas);

        datosUsuario.ventas.forEach(propiedad => {
            const tarjeta = crearTarjeta(propiedad, 'venta');
            seccionVentas.appendChild(tarjeta);
        });
    })

// -- FUNCIÓN PARA CREAR LAS TARJETAS DE COMPRAS/VENTAS --
function crearTarjeta(propiedad, tipo) {

    //Determinamos la clase y el texto según el tipo
    const claseEtiqueta = tipo === 'compra' ? 'etiquetaCompra' : 'etiquetaVenta';
    const textoEtiqueta = tipo === 'compra' ? 'Comprada' : 'Vendida';

    const tarjeta = document.createElement('div');
    tarjeta.classList.add('tarjetaPropiedad');
    tarjeta.innerHTML = `
        <figure>
            <img src="${propiedad.imagen}" loading="lazy" alt="${propiedad.titulo}">
        </figure>

        <div class="infoTarjeta">
            <div>
                <p class="${claseEtiqueta}">${textoEtiqueta}</p>
                <h3>${propiedad.titulo}</h3>
                <p class="caracteristicasPropiedad">
                    <span>${propiedad.dormitorios} dormitorios</span>
                    <span>|</span>
                    <span>${propiedad.banhos} baños</span>
                    <span>|</span>
                    <span>${propiedad.m2} m²</span>
                </p>
            </div>
            <div class="precioPropiedad">
                <p>${propiedad.precio}</p>
            </div>
        </div>
    `;
    return tarjeta;
}

document.addEventListener('DOMContentLoaded', function() {
document.getElementById('informacionCuenta').classList.add('visible');
});