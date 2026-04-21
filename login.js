var loginForm = document.getElementById("loginForm");
var mensajeLogin = document.getElementById("mensajeLogin");
var usuarioValido = "user15";
var contrasenaValida = "5678";

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();

  var usuario = document.getElementById("usuario").value.trim();
  var contrasena = document.getElementById("contrasena").value.trim();

  mensajeLogin.className = "message";

  if (usuario === "" || contrasena === "") {
    mensajeLogin.textContent = "Completa usuario y contrasena para entrar a App Mascotas.";
    mensajeLogin.classList.add("error");
    return;
  }

  if (usuario === usuarioValido && contrasena === contrasenaValida) {
    window.location.href = "formulario.html";
  } else {
    mensajeLogin.textContent = "Usuario o contrasena incorrectos. Verifica tus datos de acceso.";
    mensajeLogin.classList.add("error");
  }
});
