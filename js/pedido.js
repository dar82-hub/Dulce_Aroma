const CANTIDAD_MINIMA = 1;
const CANTIDAD_MAXIMA = 50;

const pedidoImagen = document.getElementById("pedidoImagen");
const pedidoNombre = document.getElementById("pedidoNombre");
const pedidoDescripcion = document.getElementById("pedidoDescripcion");
const pedidoPrecio = document.getElementById("pedidoPrecio");
const pedidoCantidad = document.getElementById("pedidoCantidad");
const pedidoDedicatoria = document.getElementById("pedidoDedicatoria");
const pedidoTotal = document.getElementById("pedidoTotal");
const pedidoMenos = document.getElementById("pedidoMenos");
const pedidoMas = document.getElementById("pedidoMas");
const pedidoConfirmar = document.getElementById("pedidoConfirmar");
const pedidoContacto = document.getElementById("pedidoContacto");

let productoActual = null;

function limitarCantidad(valor) {
  const numero = parseInt(valor, 10);
  if (isNaN(numero) || numero < CANTIDAD_MINIMA) {
    return CANTIDAD_MINIMA; 
  }
  if (numero > CANTIDAD_MAXIMA) {
    return CANTIDAD_MAXIMA;
  }
  return numero;
}

function actualizarTotal() {
  const cantidad = limitarCantidad(pedidoCantidad.value);
  pedidoTotal.textContent = formatoPrecio(productoActual.precio * cantidad);
  pedidoMenos.disabled = cantidad <= CANTIDAD_MINIMA;
  pedidoMas.disabled = cantidad >= CANTIDAD_MAXIMA;
}

function abrirPedido(producto) {
  productoActual = producto;
  pedidoImagen.src = producto.imagen;
  pedidoImagen.alt = producto.nombre;
  pedidoNombre.textContent = producto.nombre;
  pedidoDescripcion.textContent = producto.descripcion;
  pedidoPrecio.textContent = formatoPrecio(producto.precio) + " c/u";
  pedidoCantidad.value = CANTIDAD_MINIMA;
  pedidoDedicatoria.value = "";
  pedidoContacto.href = "contacto.html?producto=" + producto.id;
  actualizarTotal();
  abrirVentana("popupPedido");
}

function construirMensajePedido() {
  const cantidad = limitarCantidad(pedidoCantidad.value);
  const dedicatoria = pedidoDedicatoria.value.trim();
  const lineas = [
    "Hola Dulce Aroma, quiero hacer un pedido:",
    "Producto: " + productoActual.nombre,
    "Cantidad: " + cantidad,
    "Precio unitario: " + formatoPrecio(productoActual.precio),
    "Total: " + formatoPrecio(productoActual.precio * cantidad)
  ];
  if (dedicatoria !== "") {
    lineas.push("Dedicatoria: " + dedicatoria);
  }
  lineas.push("Quedo atento a la confirmación. Gracias.");
  return lineas.join("\n");
}

pedidoMenos.addEventListener("click", function () {
  pedidoCantidad.value = limitarCantidad(pedidoCantidad.value) - 1;
  actualizarTotal();
});

pedidoMas.addEventListener("click", function () {
  pedidoCantidad.value = limitarCantidad(pedidoCantidad.value) + 1;
  actualizarTotal();
});

pedidoCantidad.addEventListener("input", actualizarTotal);

pedidoCantidad.addEventListener("blur", function () {
  pedidoCantidad.value = limitarCantidad(pedidoCantidad.value);
  actualizarTotal();
});

pedidoConfirmar.addEventListener("click", function () {
  window.open(enlaceWhatsApp(construirMensajePedido()), "_blank", "noopener");
  cerrarVentanas();
});
