if (sessionStorage.getItem("sesionActiva") !== "true" || sessionStorage.getItem("tipoUsuario") !== "admin") {
    window.location.replace("login.html");
}

const formulario = document.getElementById("formProducto");

const nombreProducto = document.getElementById("nombreProducto");

const precioProducto = document.getElementById("precioProducto");

const descripcionProducto = document.getElementById("descripcionProducto");

const imagenProducto = document.getElementById("imagenProducto");

const vistaPrevia = document.getElementById("vistaPrevia");

const tablaProductos = document.getElementById("tablaProductos");

const mensajeProducto = document.getElementById("mensajeProducto");

const totalProductos = document.getElementById("totalProductos");

const productosRegistrados = document.getElementById("productosRegistrados");

const totalPedidos = document.getElementById("totalPedidos");

const sinProductos = document.getElementById("sinProductos");




let imagenSeleccionada = "";




function mostrarProductos() {

    tablaProductos.innerHTML = "";

    // Mostrar mensaje si no hay productos
    sinProductos.style.display =
        productos.length === 0 ? "block" : "none";


    productos.forEach(function(producto) {

        const fila = document.createElement("tr");

        const celdaId = document.createElement("td");

        const celdaNombre = document.createElement("td");

        const celdaDescripcion = document.createElement("td");

        const celdaPrecio = document.createElement("td");

        const celdaImagen = document.createElement("td");

        const celdaAcciones = document.createElement("td");


        // Colocar datos
        celdaId.textContent = producto.id;

        celdaNombre.textContent = producto.nombre;

        celdaDescripcion.textContent = producto.descripcion;

        celdaPrecio.textContent = formatoPrecio(producto.precio);

        const imagen = document.createElement("img");

        imagen.src = producto.imagen;

        imagen.alt = producto.nombre;

        imagen.className = "miniatura-producto";

        celdaImagen.appendChild(imagen);


        // Crear botón eliminar
        const botonEliminar = document.createElement("button");

        botonEliminar.textContent = "Eliminar";

        botonEliminar.classList.add("btn-eliminar");


        botonEliminar.addEventListener("click", function() {

            eliminarProducto(producto.id);

        });


        celdaAcciones.appendChild(botonEliminar);


        // Agregar celdas a la fila
        fila.appendChild(celdaId);

        fila.appendChild(celdaNombre);

        fila.appendChild(celdaDescripcion);

        fila.appendChild(celdaPrecio);

        fila.appendChild(celdaImagen);

        fila.appendChild(celdaAcciones);


        // Agregar fila a la tabla
        tablaProductos.appendChild(fila);

    });


    actualizarResumen();

}


formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const nombre = nombreProducto.value.trim();

    const precio = Number(precioProducto.value);

    const descripcion = descripcionProducto.value.trim();


   
    if (
        nombre === "" ||
        descripcion === "" ||
        !Number.isFinite(precio) ||
        precio <= 0
    ) {

        mensajeProducto.textContent = "Ingresa datos válidos.";

        mensajeProducto.style.color = "red";

        return;

    }


  
    if (!imagenSeleccionada) {

        mensajeProducto.textContent = "Selecciona una imagen válida para el producto.";

        mensajeProducto.style.color = "red";

        return;

    }

    const nuevoProducto = {

        id: Date.now(),

        nombre: nombre,

        precio: precio,

        descripcion: descripcion,

        imagen: imagenSeleccionada

    };


    // Agregar al arreglo
    productos.push(nuevoProducto);


   
    try {

        guardarProductos(productos);

    } catch (error) {

        productos.pop();

        mensajeProducto.textContent = "No se pudo guardar. Usa una imagen más pequeña.";

        mensajeProducto.style.color = "red";

        return;

    }

    mostrarProductos();


    mensajeProducto.textContent =
        "Producto registrado correctamente.";

    mensajeProducto.style.color = "green";


    // Limpiar campos
    formulario.reset();

    imagenSeleccionada = "";

    vistaPrevia.removeAttribute("src");

    vistaPrevia.classList.add("oculto");

});




function eliminarProducto(id) {

    const confirmar = confirm(
        "¿Deseas eliminar este producto?"
    );

    if (confirmar) {

        productos = productos.filter(function(producto) {

            return producto.id !== id;

        });

        guardarProductos(productos);

        mostrarProductos();

    }

}



function actualizarResumen() {

    totalProductos.textContent = productos.length;

    productosRegistrados.textContent = productos.length;

    // Pedidos todavía no conectados
    totalPedidos.textContent = 0;

}



const btnMenu = document.getElementById("btnMenu");

const sidebar = document.getElementById("sidebar");


btnMenu.addEventListener("click", function() {

    sidebar.classList.toggle("mostrar");

});




const enlacesMenu = document.querySelectorAll(".menu-link");


enlacesMenu.forEach(function(enlace) {

    enlace.addEventListener("click", function() {

        enlacesMenu.forEach(function(item) {

            item.classList.remove("activo");

        });

        enlace.classList.add("activo");

        sidebar.classList.remove("mostrar");

    });

});




const btnCerrarSesion = document.getElementById("btnCerrarSesion");


btnCerrarSesion.addEventListener("click", function() {

    const confirmar = confirm("¿Deseas cerrar sesión?");

    if (confirmar) {

        sessionStorage.removeItem("sesionActiva");

        sessionStorage.removeItem("tipoUsuario");

        window.location.href = "index.html";

    }

});




imagenProducto.addEventListener("change", function () {

    const archivo = imagenProducto.files[0];

    imagenSeleccionada = "";

    vistaPrevia.classList.add("oculto");

    if (!archivo) return;

    if (!archivo.type.startsWith("image/") || archivo.size > 2 * 1024 * 1024) {

        imagenProducto.value = "";

        mensajeProducto.textContent = "La imagen debe ser PNG, JPG o WEBP y pesar máximo 2 MB.";

        mensajeProducto.style.color = "red";

        return;

    }

    const lector = new FileReader();

    lector.addEventListener("load", function () {

        imagenSeleccionada = lector.result;

        vistaPrevia.src = imagenSeleccionada;

        vistaPrevia.classList.remove("oculto");

    });

    lector.readAsDataURL(archivo);

});

mostrarProductos();
