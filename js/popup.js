const overlay = document.getElementById("overlay");
let ventanaActiva = null;
let elementoPrevio = null;

function abrirVentana(id) {
  const ventana = document.getElementById(id);
  if (!ventana || !overlay) {
    return;
  }
  cerrarVentanas();
  elementoPrevio = document.activeElement;
  ventana.style.display = "block";
  overlay.style.display = "block";
  document.body.classList.add("sin-scroll");
  ventanaActiva = ventana;
  ventana.focus();
}

function cerrarVentanas() {
  if (!ventanaActiva) {
    return;
  }
  ventanaActiva.style.display = "none";
  overlay.style.display = "none";
  document.body.classList.remove("sin-scroll");
  ventanaActiva = null;
  if (elementoPrevio && elementoPrevio.focus) {
    elementoPrevio.focus();
  }
}

if (overlay) {
  overlay.addEventListener("click", cerrarVentanas);
}

document.querySelectorAll("[data-cerrar]").forEach(function (boton) {
  boton.addEventListener("click", cerrarVentanas);
});

document.addEventListener("keydown", function (evento) {
  if (evento.key === "Escape") {
    cerrarVentanas();
  }
});
