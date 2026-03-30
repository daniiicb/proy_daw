/* -- Cerrar el menú al redimensionar -- */
window.addEventListener('resize', () => {
    if (window.innerWidth > 1250) {
        document.getElementById('hamburguesa').checked = false;
    }
});