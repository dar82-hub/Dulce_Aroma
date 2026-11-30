const formulario = document.getElementById("formularioContacto");
const campoNombre = document.getElementById("nombre");
const campoEmail = document.getElementById("email");
const campoTelefono = document.getElementById("telefono");
const campoProducto = document.getElementById("producto");
const campoCantidad = document.getElementById("cantidad");
const campoFecha = document.getElementById("fecha");
const campoDireccion = document.getElementById("direccion");
const campoMensaje = document.getElementById("mensaje");
const grupoDireccion = document.getElementById("grupoDireccion");
const totalEstimado = document.getElementById("totalEstimado");
const opcionesEntrega = document.getElementsByName("entrega");
const patronEmail = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const patronNombre = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ' ]+$/;
const patronTelefono = /^9\d{8}$/;

function fechaHoy() {
  const hoy = new Date();
  const mes = String(hoy.getMonth() + 1).padStart(2, "0");
  const dia = String(hoy.getDate()).padStart(2, "0");
  return hoy.getFullYear() + "-" + mes + "-" + dia;
}

function formatoFecha(valor) {
  const partes = valor.split("-");
  return partes[2] + "/" + partes[1] + "/" + partes[0];
}

function llenarProductos() {
  const inicial = document.createElement("option");
  inicial.value = "";
  inicial.textContent = "Selecciona un producto";
  campoProducto.appendChild(inicial);
  productos.forEach(function (producto) {
    const opcion = document.createElement("option");
    opcion.value = producto.id;
    opcion.textContent = producto.nombre + " - " + formatoPrecio(producto.precio);
    campoProducto.appendChild(opcion);
  });
}

function preseleccionarProducto() {
  const id = new URLSearchParams(window.location.search).get("producto");
  if (id && buscarProducto(id)) {
    campoProducto.value = id;
  }
}

function obtenerEntrega() {
  for (let i = 0; i < opcionesEntrega.length; i++) {
    if (opcionesEntrega[i].checked) {
      return opcionesEntrega[i].value;
    }
  }
  return "recojo";
}

function describirEntrega(tipo) {
  switch (tipo) {
    case "recojo":
      return "Recojo en tienda (Av. Nicolas Ayllon, Ate)";
    case "delivery":
      return "Delivery (el costo se coordina por WhatsApp)";
    default:
      return "Por coordinar";
  }
}

function mostrarEstado(campo, mensaje) {
  const error = document.getElementById(campo.id + "Error");
  const conError = mensaje !== "";
  error.textContent = mensaje;
  campo.classList.toggle("invalido", conError);
  campo.classList.toggle("valido", !conError && campo.value.trim() !== "");
  campo.setAttribute("aria-invalid", conError ? "true" : "false");
  return !conError;
}

function validarNombre() {
  const valor = campoNombre.value.trim();
  let mensaje = "";
  if (valor === "") {
    mensaje = "Ingresa tu nombre.";
  } else if (valor.length < 3) {
    mensaje = "El nombre debe tener al menos 3 caracteres.";
  } else if (!patronNombre.test(valor)) {
    mensaje = "El nombre solo puede tener letras y espacios.";
  }
  return mostrarEstado(campoNombre, mensaje);
}

function validarEmail() {
  const valor = campoEmail.value.trim();
  let mensaje = "";
  if (valor === "") {
    mensaje = "Ingresa tu correo electrónico.";
  } else if (!patronEmail.test(valor)) {
    mensaje = "Ingresa un correo válido, por ejemplo nombre@correo.com.";
  }
  return mostrarEstado(campoEmail, mensaje);
}

function validarTelefono() {
  const valor = campoTelefono.value.replace(/\s/g, "");
  let mensaje = "";
  if (valor === "") {
    mensaje = "Ingresa tu número de celular.";
  } else if (!patronTelefono.test(valor)) {
    mensaje = "Ingresa un celular de 9 dígitos que empiece con 9.";
  }
  return mostrarEstado(campoTelefono, mensaje);
}

function validarProducto() {
  const mensaje = campoProducto.value === "" ? "Selecciona un producto." : "";
  return mostrarEstado(campoProducto, mensaje);
}

function validarCantidad() {
  const valor = campoCantidad.value.trim();
  const numero = Number(valor);
  let mensaje = "";
  if (valor === "" || !Number.isInteger(numero) || numero < 1 || numero > 50) {
    mensaje = "La cantidad debe ser un número entero entre 1 y 50.";
  }
  return mostrarEstado(campoCantidad, mensaje);
}

function validarFecha() {
  const valor = campoFecha.value;
  let mensaje = "";
  if (valor === "") {
    mensaje = "Elige la fecha de entrega.";
  } else if (valor < fechaHoy()) {
    mensaje = "La fecha no puede ser anterior a hoy.";
  }
  return mostrarEstado(campoFecha, mensaje);
}

function validarDireccion() {
  const valor = campoDireccion.value.trim();
  let mensaje = "";
  if (obtenerEntrega() === "delivery" && valor.length < 8) {
    mensaje = "Ingresa una dirección de entrega completa.";
  }
  return mostrarEstado(campoDireccion, mensaje);
}

function validarMensaje() {
  const mensaje = campoMensaje.value.length > 300 ? "El mensaje no puede pasar de 300 caracteres." : "";
  return mostrarEstado(campoMensaje, mensaje);
}

function actualizarTotal() {
  const producto = buscarProducto(campoProducto.value);
  const cantidad = Number(campoCantidad.value);
  if (producto && Number.isInteger(cantidad) && cantidad >= 1 && cantidad <= 50) {
    totalEstimado.textContent = "Total estimado: " + formatoPrecio(producto.precio * cantidad);
  } else {
    totalEstimado.textContent = "";
  }
}

function actualizarDireccion() {
  const esDelivery = obtenerEntrega() === "delivery";
  grupoDireccion.classList.toggle("oculto", !esDelivery);
  if (!esDelivery) {
    campoDireccion.value = "";
    mostrarEstado(campoDireccion, "");
  }
}

function limpiarEstados() {
  formulario.querySelectorAll(".formulario_input").forEach(function (campo) {
    campo.classList.remove("valido", "invalido");
    campo.removeAttribute("aria-invalid");
  });
  formulario.querySelectorAll(".error").forEach(function (error) {
    error.textContent = "";
  });
}

function construirMensaje() {
  const producto = buscarProducto(campoProducto.value);
  const cantidad = Number(campoCantidad.value);
  const tipo = obtenerEntrega();
  const lineas = [
    "Hola Dulce Aroma, quiero hacer un pedido:",
    "Producto: " + producto.nombre,
    "Cantidad: " + cantidad,
    "Total estimado: " + formatoPrecio(producto.precio * cantidad),
    "Fecha de entrega: " + formatoFecha(campoFecha.value),
    "Entrega: " + describirEntrega(tipo)
  ];
  if (tipo === "delivery") {
    lineas.push("Dirección: " + campoDireccion.value.trim());
  }
  lineas.push("Nombre: " + campoNombre.value.trim());
  lineas.push("Celular: " + campoTelefono.value.replace(/\s/g, ""));
  lineas.push("Correo: " + campoEmail.value.trim());
  if (campoMensaje.value.trim() !== "") {
    lineas.push("Mensaje: " + campoMensaje.value.trim());
  }
  return lineas.join("\n");
}

function mostrarExito(nombre, enlace) {
  document.getElementById("exitoTexto").textContent =
    "Gracias, " + nombre + ". Abrimos WhatsApp con tu pedido listo para enviar. Si no se abrió, usa el botón de abajo.";
  document.getElementById("exitoWhatsApp").href = enlace;
  abrirVentana("popupExito");
}

llenarProductos();
preseleccionarProducto();
campoFecha.min = fechaHoy();
actualizarTotal();

campoNombre.addEventListener("blur", validarNombre);
campoEmail.addEventListener("blur", validarEmail);
campoTelefono.addEventListener("blur", validarTelefono);
campoFecha.addEventListener("change", validarFecha);
campoDireccion.addEventListener("blur", validarDireccion);
campoMensaje.addEventListener("input", validarMensaje);

campoProducto.addEventListener("change", function () {
  validarProducto();
  actualizarTotal();
});

campoCantidad.addEventListener("input", function () {
  validarCantidad();
  actualizarTotal();
});

for (let i = 0; i < opcionesEntrega.length; i++) {
  opcionesEntrega[i].addEventListener("change", actualizarDireccion);
}

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();

  validarNombre();
  validarEmail();
  validarTelefono();
  validarProducto();
  validarCantidad();
  validarFecha();
  validarDireccion();
  validarMensaje();

  const primerError = formulario.querySelector(".invalido");
  if (primerError) {
    primerError.focus();
    return;
  }

  const nombre = campoNombre.value.trim();
  const enlace = enlaceWhatsApp(construirMensaje());
  window.open(enlace, "_blank", "noopener");
  mostrarExito(nombre, enlace);
  formulario.reset();
  limpiarEstados();
  actualizarDireccion();
  actualizarTotal();
});
