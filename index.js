class Producto {
    constructor(nombre, precio, imagen) {
        this.nombre = nombre;
        this.precio = precio;
        this.imagen = imagen;
    }
}

const form = document.getElementById("formProducto");
const inputNombre = document.getElementById("Nombre");
const inputPrecio = document.getElementById("Precio");
const inputImagen = document.getElementById("Imagen");
const contenedorError = document.getElementById("mensajeError");
const textoError = document.getElementById("textoError");
const grilla = document.getElementById("grilla");

let productos = JSON.parse(localStorage.getItem("productos")) || [];

function guardar() {
    localStorage.setItem("productos", JSON.stringify(productos));
}

function mostrarError(texto) {
    textoError.textContent = texto;
    contenedorError.hidden = false;
}

function ocultarError() {
    contenedorError.hidden = true;
}

function render() {
    grilla.innerHTML = "";

    if (productos.length === 0) {
        grilla.innerHTML =
            '<p class="col-span-full text-center text-gray-500">No cargaste productos</p>';
        return;
    }

    productos.forEach((producto, indice) => {
        const tarjeta = document.createElement("article");
        tarjeta.className = "bg-white rounded-xl shadow overflow-hidden flex flex-col";

        const img = document.createElement("img");
        img.src = producto.imagen;
        img.alt = producto.nombre;
        img.className = "w-full h-48 object-cover bg-gray-200";

        const cuerpo = document.createElement("div");
        cuerpo.className = "p-4 flex flex-col gap-2 flex-1";

        const nombre = document.createElement("h2");
        nombre.className = "text-lg font-semibold";
        nombre.textContent = producto.nombre;

        const precio = document.createElement("p");
        precio.className = "text-blue-600 font-bold";
        precio.textContent = "$" + producto.precio;

        const btnEliminar = document.createElement("button");
        btnEliminar.className =
            "mt-auto bg-red-500 hover:bg-red-600 text-white rounded py-2 transition";
        btnEliminar.textContent = "Eliminar";
        btnEliminar.addEventListener("click", () => eliminar(indice));

        cuerpo.append(nombre, precio, btnEliminar);
        tarjeta.append(img, cuerpo);
        grilla.append(tarjeta);
    });
}

function eliminar(indice) {
    productos.splice(indice, 1);
    guardar();
    render();
}

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const nombre = inputNombre.value.trim();
    const precio = parseFloat(inputPrecio.value);
    const imagen = inputImagen.value.trim();

    if (!nombre || isNaN(precio) || !imagen) {
        mostrarError("Todos los campos son obligatorios.");
        return;
    }

    if (precio <= 0) {
        mostrarError("El precio debe ser mayor a 0.");
        return;
    }

    ocultarError();
    productos.push(new Producto(nombre, precio, imagen));
    guardar();
    render();
    form.reset();
});

render();
