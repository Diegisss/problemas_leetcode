let imagenes = document.querySelectorAll(".animacion");
imagenes.forEach((imagen) => {
    imagen.addEventListener('click', () => {
        imagen.classList.toggle("giro");
    });
});