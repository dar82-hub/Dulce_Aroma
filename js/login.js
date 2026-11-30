const formulario = document.getElementById("formLogin");

const usuario = document.getElementById("usuario");

const password = document.getElementById("password");

const mostrarPassword = document.getElementById("mostrarPassword");

const mensaje = document.getElementById("mensaje");

if (sessionStorage.getItem("sesionActiva") === "true" && sessionStorage.getItem("tipoUsuario") === "admin") {
    window.location.replace("admin.html");
}


// MOSTRAR Y OCULTAR CONTRASEÑA
mostrarPassword.addEventListener("click", function () {

    if (password.type === "password") {

        password.type = "text";

        mostrarPassword.textContent = "Ocultar";

    } else {

        password.type = "password";

        mostrarPassword.textContent = "Mostrar";

    }

});


// EVENTO DEL FORMULARIO
formulario.addEventListener("submit", function (event) {

    // Evita que la página se recargue
    event.preventDefault();

    // Obtener los valores ingresados
    const usuarioIngresado = usuario.value.trim();

    const passwordIngresada = password.value.trim();


    // Validar campos
    if (usuarioIngresado === "" || passwordIngresada === "") {

        mensaje.textContent = "Completa todos los campos";

        return;
    }


    // DEMOSTRACIÓN TEMPORAL
    if (
        usuarioIngresado === "admin" &&
        passwordIngresada === "12345"
    ) {
        sessionStorage.setItem("sesionActiva", "true");

    sessionStorage.setItem("tipoUsuario", "admin");

        mensaje.textContent = "Inicio de sesión correcto";

        mensaje.style.color = "green";

        window.location.href = "admin.html";

    } else {

        mensaje.textContent = "Usuario o contraseña incorrectos";

        mensaje.style.color = "red";

    }

});
