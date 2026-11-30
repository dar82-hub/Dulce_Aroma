
const CLAVE_PRODUCTOS = "productos";


// =====================================
// 2. OBTENER TODOS LOS PRODUCTOS
// =====================================

function obtenerProductos() {

    const datos = localStorage.getItem(CLAVE_PRODUCTOS);

    if (datos === null) {
        return [];
    }

    try {
        const productos = JSON.parse(datos);

        return Array.isArray(productos) ? productos : [];

    } catch (error) {

        console.error("Error al recuperar productos:", error);

        return [];
    }
}


// =====================================
// 3. GUARDAR PRODUCTOS
// =====================================

function guardarProductos(productos) {

    localStorage.setItem(
        CLAVE_PRODUCTOS,
        JSON.stringify(productos)
    );
}


// =====================================
// 4. AGREGAR PRODUCTO
// =====================================

function agregarProducto(producto) {

    const productos = obtenerProductos();

    productos.push(producto);

    guardarProductos(productos);
}


// =====================================
// 5. BUSCAR PRODUCTO POR ID
// =====================================

function buscarProductoPorId(id) {

    const productos = obtenerProductos();

    return productos.find(function(producto) {

        return producto.id === id;

    });
}


// =====================================
// 6. ACTUALIZAR PRODUCTO
// =====================================

function actualizarProducto(productoActualizado) {

    const productos = obtenerProductos();

    const nuevosProductos = productos.map(function(producto) {

        if (producto.id === productoActualizado.id) {

            return productoActualizado;

        }

        return producto;

    });

    guardarProductos(nuevosProductos);
}


// =====================================
// 7. ELIMINAR PRODUCTO
// =====================================

function eliminarProducto(id) {

    const productos = obtenerProductos();

    const nuevosProductos = productos.filter(function(producto) {

        return producto.id !== id;

    });

    guardarProductos(nuevosProductos);
}


// =====================================
// 8. INICIALIZAR PRODUCTOS
// =====================================

function inicializarProductos(productosIniciales) {

    const productosGuardados = localStorage.getItem(CLAVE_PRODUCTOS);

    if (productosGuardados === null) {

        guardarProductos(productosIniciales);

    }

}