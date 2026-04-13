// Evento de escucha para el scroll de la ventana
window.onscroll = function() {
    manejarSticky();
};

// Obtenemos el elemento header por su ID
const header = document.getElementById("miHeader");

// Obtenemos la distancia (offset) inicial del header respecto al top de la página
const posicionOriginal = header.offsetTop;

/**
 * Función que añade o quita la clase "sticky" del header
 * dependiendo de la posición de scroll actual.
 */
function manejarSticky() {
    // pageYOffset nos dice cuántos píxeles hemos bajado en la ventana
    if (window.pageYOffset > posicionOriginal) {
        // Si hemos bajado más de la posición original del header, lo pegamos
        header.classList.add("sticky");
    } else {
        // En caso contrario, si volvemos arriba, le quitamos la clase
        header.classList.remove("sticky");
    }
}
