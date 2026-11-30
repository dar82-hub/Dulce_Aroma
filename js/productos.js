const grilla = document.getElementById("productos");
const buscador = document.getElementById("buscar");
const contador = document.getElementById("contador");

function normalizar(texto) {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function crearTarjeta(producto) {
  const tarjeta = document.createElement("div");
  tarjeta.classList.add("tarjeta");

  const imagen = document.createElement("img");
  imagen.src = producto.imagen;
  imagen.alt = producto.nombre;
  imagen.loading = "lazy";

  const texto = document.createElement("div");
  texto.classList.add("tarjeta-texto");

  const titulo = document.createElement("h3");
  titulo.textContent = producto.nombre;

  const descripcion = document.createElement("p");
  descripcion.classList.add("tarjeta-descripcion");
  descripcion.textContent = producto.descripcion;

  const precio = document.createElement("p");
  precio.classList.add("precio");
  precio.textContent = formatoPrecio(producto.precio);

  const boton = document.createElement("button");
  boton.type = "button";
  boton.classList.add("btn-detalle");
  boton.innerHTML = '<i class="fa-solid fa-cart-shopping"></i> Pedir';
  boton.addEventListener("click", function () {
    abrirPedido(producto);
  });

  texto.appendChild(titulo);
  texto.appendChild(descripcion);
  texto.appendChild(precio);
  texto.appendChild(boton);
  tarjeta.appendChild(imagen);
  tarjeta.appendChild(texto);
  return tarjeta;
}

function actualizarContador(cantidad) {
  const total = productos.length;
  if (cantidad === total) {
    contador.textContent = "Mostrando los " + total + " productos";
  } else if (cantidad === 0) {
    contador.textContent = "Sin resultados";
  } else if (cantidad === 1) {
    contador.textContent = "Mostrando 1 de " + total + " productos";
  } else {
    contador.textContent = "Mostrando " + cantidad + " de " + total + " productos";
  }
}

function mostrarProductos(lista) {
  grilla.innerHTML = "";
  if (lista.length === 0) {
    const aviso = document.createElement("p");
    aviso.classList.add("sin-resultados");
    aviso.textContent = "No se encontraron productos para tu búsqueda.";
    grilla.appendChild(aviso);
  } else {
    lista.forEach(function (producto) {
      grilla.appendChild(crearTarjeta(producto));
    });
  }
  actualizarContador(lista.length);
}

function mostrarListaDePrecios() {
  const cuerpoTabla = document.querySelector(".table_container tbody");
  if (!cuerpoTabla) return;

  cuerpoTabla.innerHTML = "";
  productos.forEach(function (producto) {
    const fila = document.createElement("tr");
    [producto.nombre, producto.descripcion, formatoPrecio(producto.precio)].forEach(function (valor) {
      const celda = document.createElement("td");
      celda.textContent = valor;
      fila.appendChild(celda);
    });
    cuerpoTabla.appendChild(fila);
  });
}

buscador.addEventListener("input", function () {
  const termino = normalizar(buscador.value);
  const filtrados = productos.filter(function (producto) {
    return normalizar(producto.nombre).includes(termino) ||
      normalizar(producto.descripcion).includes(termino);
  });
  mostrarProductos(filtrados);
});

mostrarProductos(productos);
mostrarListaDePrecios();
