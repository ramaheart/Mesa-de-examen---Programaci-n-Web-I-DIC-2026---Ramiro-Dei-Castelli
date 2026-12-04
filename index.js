class producto {
    constructor(nombre, precio, imagen) {
        this.nombre = nombre;
        this.precio = precio;
        this.imagen = imagen;
    }
}

const Form = document.getElementById("formProducto")
const inputNombre = document.getElementById("Nombre")
const inputPrecio = document.getElementById("Precio")
const inputImagen = document.getElementById("Imagen")
const mensajeError = document.getElementById("Error")
const grilla = document.getElementById("grilla")

let productos = JSON.parse(localStorage.getItem("productos"))

function guardar() {
    localStorage.setItem("productos", JSON.stringify(productos));
}

function mostrarError(texto) {
    mensajeError.textContent = texto;
    mensajeError.classList.remove("hidden");
}

function ocultarError() {
    mensajeError.classList.add("hidden");
}

function render() {

    grilla.innerHTML = "";

    if (productos.length === 0) {
        grilla.innerHTML =
            `<p class""> No cargaste productos <p>`
        return;
    }
    productos.forEach((element, indice) => {
        const tarjeta = document.createElement("article")
        tarjeta.className = ""

        const img =document.createElement ("img")
        img.src= producto.imagen;
        img.alt = producto.nombre;
        img.className =""

        const cuerpo =document.createElement("div")
        cuerpo.className = ""

        const nombre =document.createElement("h2")
        nombre.className = ""
        nombre.textContent = producto.nombre

        const precio =document.createElement("p")
        precio.className =""
        precio.textContent = producto.precio

        const btnEliminar = document.createElement("button")
        btnEliminar.className =""
        btnEliminar.textContent = "eliminar"
        btnEliminar.addEventListener("click", () => eliminar(indice))

        cuerpo.append(nombre,precio,btnEliminar)
        tarjeta.append(img,cuerpo)
        grilla.append(tarjeta);
    });

}

function eliminar(indice) {
    productos.splice(indice, 1)
    guardar();
    render();
}

Form.addEventListener("submit", (event) => {
    event.preventDefault();

    const Nombre = inputNombre.value.trim();
    const precio = parseFloat(inputPrecio.value);
    const imagen = inputImagen.value.trim();

    if (!nombre || isNaN(precio) || !imagen) {
        mostrarError("Todos los campos son obligatorios.");
        return
    }

    if (precio <= 0) {
        mostrarError("Precio debe ser mayor a 0");
        return;
    }

    ocultarError();
    productos.push(new producto(nombre, precio, imagen))
    guardar();
    render();
    Form.reset();
});

render();
