var registroForm = document.getElementById("registroForm");
var mensajeRegistro = document.getElementById("mensajeRegistro");

function mostrarMensaje(texto, tipo) {
  mensajeRegistro.textContent = texto;
  mensajeRegistro.className = "message " + tipo;
}

function emailValido(email) {
  return email.includes("@") && email.includes(".");
}

registroForm.addEventListener("submit", function (event) {
  event.preventDefault();

  var nombre = document.getElementById("nombre").value.trim();
  var email = document.getElementById("email").value.trim();
  var edad = Number(document.getElementById("edad").value);
  var comentario = document.getElementById("comentario").value.trim();

  if (nombre.length < 3) {
    mostrarMensaje("El nombre debe tener al menos 3 caracteres.", "error");
    return;
  }

  if (!emailValido(email)) {
    mostrarMensaje("Ingresa un email valido del cuidador responsable.", "error");
    return;
  }

  if (isNaN(edad) || edad < 21 || edad % 1 !== 0) {
    mostrarMensaje("La edad debe ser un numero entero mayor o igual a 21 anos.", "error");
    return;
  }

  if (comentario.length < 10) {
    mostrarMensaje("El comentario debe tener al menos 10 caracteres sobre la mascota.", "error");
    return;
  }

  mostrarMensaje("Mascota registrada correctamente. La ficha fue guardada en el club.", "success");
  registroForm.reset();

  setTimeout(function () {
    window.location.href = "acceso.html";
  }, 1000);
});
