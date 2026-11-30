const botonMenu = document.getElementById("botonMenu");
const enlacesMenu = document.getElementsByClassName("nav-enlace");
const ANCHO_MOVIL = 600;

function menuAbierto() {
  return !enlacesMenu[0].classList.contains("desaparece");
}

function actualizarBoton(abierto) {
  const icono = botonMenu.querySelector("i");
  botonMenu.setAttribute("aria-expanded", abierto ? "true" : "false");
  botonMenu.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
  icono.className = abierto ? "fa-solid fa-xmark" : "fa-solid fa-bars";
}

function accion() {
  for (let i = 0; i < enlacesMenu.length; i++) {
    enlacesMenu[i].classList.toggle("desaparece");
  }
  actualizarBoton(menuAbierto());
}

function cerrarMenu() {
  for (let i = 0; i < enlacesMenu.length; i++) {
    enlacesMenu[i].classList.add("desaparece");
  }
  actualizarBoton(false);
}

botonMenu.addEventListener("click", accion);

window.addEventListener("resize", function () {
  if (window.innerWidth > ANCHO_MOVIL && menuAbierto()) {
    cerrarMenu();
  }
});
