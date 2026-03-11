
const formulario = document.getElementById('form2');
const inputNombre = document.getElementById('nombre2');
const inputPassword = document.getElementById('password');

formulario.addEventListener('submit', function(evento) {

    evento.preventDefault();

    const nombre = inputNombre.value.trim();
    const password = inputPassword.value;

    if (nombre !== "" && password.length >= 8) {

        formulario.style.backgroundColor = "green";
        console.log("Validación exitosa");
    } else {

        formulario.style.backgroundColor = "red";
        
        if (nombre === "") {
            alert("El nombre no puede estar vacío.");
        } else if (password.length < 8) {
            alert("La contraseña debe tener al menos 8 caracteres.");
        }
    }
});