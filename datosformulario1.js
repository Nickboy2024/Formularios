
const formulario = document.getElementById('registro');
const inputNombre = document.getElementById('nombre');

formulario.addEventListener('submit', function(evento) {
    
    const nombreValido = inputNombre.value.trim();

    if (nombreValido === "") {

        evento.preventDefault();
        alert("El nombre es obligatorio");
    }
});