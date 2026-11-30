const NUMERO_WHATSAPP = "51920451761";

const CLAVE_CATALOGO = "dulceAromaCatalogo";

const PRODUCTOS_INICIALES = [
  {
    id: "tres-leches",
    nombre: "Torta Tres Leches",
    descripcion: "Bizcochuelo de vainilla humedecido con tres tipos de leche, relleno de manjar blanco y cubierto con crema chantilly y canela",
    precio: 12, 
          imagen: "../Imagenes/torta tres leches.jpg"
  },
  {
    id: "chocolate-manjar",
    nombre: "Torta de Chocolate con Manjar",
    descripcion: "Bizcochuelo húmedo de chocolate, relleno de manjar blanco y fudge de chocolate, decorado con chocolate rallado",
    precio: 14,
    imagen: "../Imagenes/Torta de Chocolate con Manjar.jpg"
  },
  {
    id: "lucuma",
    nombre: "Torta de Lúcuma",
    descripcion: "Bizcochuelo de vainilla con mousse de lúcuma, relleno de manjar blanco y cobertura de crema",
    precio: 15,
    imagen: "../Imagenes/torta de lucuma.jpg"
  },
  {
    id: "suspiro-limena",
    nombre: "Suspiro a la Limeña",
    descripcion: "Cremoso dulce de leche y yemas, cubierto con merengue italiano, canela y un toque de oporto",
    precio: 10,
    imagen: "../Imagenes/suspiro a la limena.jpg"
  },
  {
    id: "cupcake-choco-manjar",
    nombre: "Cupcake de Chocolate y Manjar",
    descripcion: "Cupcake de chocolate relleno de manjar blanco, cubierto con crema de chocolate y decorado con chispas",
    precio: 8,
    imagen: "../Imagenes/cupcake de chocolate y manjar.jpg"
  },
  {
    id: "pay-maracuya",
    nombre: "Pay de Maracuyá",
    descripcion: "Base crocante de galleta, relleno cremoso de maracuyá y cobertura suave de merengue",
    precio: 10,
    imagen: "../Imagenes/pay de maracuya.jpg"
  },
  {
    id: "cheesecake-fresa",
    nombre: "Cheesecake de Fresa",
    descripcion: "Base de galleta, crema de queso suave y cobertura de salsa de fresa natural",
    precio: 12,
    imagen: "../Imagenes/cheesecake de fresa.jpg"
  },
  {
    id: "pie-limon",
    nombre: "Pie de Limón",
    descripcion: "Base crocante de galleta, relleno cremoso de limón y cubierta de merengue italiano",
    precio: 10,
    imagen: "../Imagenes/pie de limon.jpg"
  },
  {
    id: "coco-manjar",
    nombre: "Torta de Coco y Manjar",
    descripcion: "Bizcochuelo de vainilla con relleno de manjar blanco, crema de coco y coco rallado",
    precio: 14,
    imagen: "../Imagenes/torta de coco y manjar.jpg"
  },
  {
    id: "alfajores",
    nombre: "Alfajores con Manjar Blanco",
    descripcion: "Dos galletas suaves y delicadas unidas con abundante manjar blanco y espolvoreadas con azúcar en polvo",
    precio: 6,
    imagen: "../Imagenes/alfajores con manjar blanco.jpg"
  }
];

function copiarProductosIniciales() {
  return PRODUCTOS_INICIALES.map(function (producto) {
    return Object.assign({}, producto);
  });
}

function obtenerProductos() {
  try {
    const guardados = localStorage.getItem(CLAVE_CATALOGO);
    if (guardados === null) {
      const iniciales = copiarProductosIniciales();
      localStorage.setItem(CLAVE_CATALOGO, JSON.stringify(iniciales));
      return iniciales;
    }
    const catalogo = JSON.parse(guardados);
    return Array.isArray(catalogo) ? catalogo : copiarProductosIniciales();
  } catch (error) {
    console.error("No se pudo leer el catálogo:", error);
    return copiarProductosIniciales();
  }
}

function guardarProductos(catalogo) {
  localStorage.setItem(CLAVE_CATALOGO, JSON.stringify(catalogo));
  productos = catalogo;
}

let productos = obtenerProductos();

function formatoPrecio(valor) {
  return "S/ " + valor.toFixed(2);
}

function buscarProducto(id) {
  return productos.find(function (producto) {
    return producto.id === id;
  });
}

function enlaceWhatsApp(texto) {
  return "https://wa.me/" + NUMERO_WHATSAPP + "?text=" + encodeURIComponent(texto);
}
