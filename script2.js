const productosRest1 = [
    {
        id: "p001",
        nombre: "Hamburguesa clásica",
        precio: 18000,
        presentacion: "125 g de carne",
        descripcion: "Carne, queso, lechuga, tomate y salsas.",
        imagen: "IMG/hm_1.png"
    },
    {
        id: "p002",
        nombre: "Hamburguesa doble",
        precio: 25000,
        presentacion: "250 g de carne",
        descripcion: "Doble carne, doble queso y tocineta.",
        imagen: "IMG/hm_2.png"
    },
    {
        id: "p003",
        nombre: "Hamburguesa BBQ",
        precio: 23000,
        presentacion: "125 g de carne",
        descripcion: "Carne, aros de cebolla, queso y salsa BBQ.",
        imagen: "IMG/hm_3.png"
    }
];

const productosRest2 = [
    {
        id: "p004",
        nombre: "Pizza hawaiana",
        precio: 22000,
        presentacion: "4, 6 y 8 porcionmes",
        descripcion: "Jamón, piña y queso mozzarella.",
        imagen: "IMG/pz_1.png"
    },
    {
        id: "p005",
        nombre: "Pizza pepperoni",
        precio: 24000,
        presentacion: "4, 6 y 8 porciones",
        descripcion: "Pepperoni, queso mozzarella y salsa de tomate.",
        imagen: "IMG/pz_2.png"
    },
    {
        id: "p006",
        nombre: "Pizza tres carnes",
        precio: 28000,
        presentacion: "4, 6 y 8 porciones",
        descripcion: "Jamón, pepperoni, tocineta y queso.",
        imagen: "IMG/pz_3.png"
    }
];

const productosRest3 = [
    {
        id: "p007",
        nombre: "Pollo crocante",
        precio: 22000,
        presentacion: "1-3 personas",
        descripcion: "Tres piezas de pollo apanado con papas fritas.",
        imagen: "IMG/pl_1.png"
    },
    {
        id: "p008",
        nombre: "Alitas BBQ",
        precio: 20000,
        presentacion: "2-3 personas",
        descripcion: "Seis alitas de pollo bañadas en salsa BBQ.",
        imagen: "IMG/pl_2.png"
    },
    {
        id: "p009",
        nombre: "Nuggets de pollo",
        precio: 17000,
        presentacion: "2-3 personas",
        descripcion: "Diez nuggets acompañados de papas fritas.",
        imagen: "IMG/pl_3.png"
    }
];

let carrito = JSON.parse(sessionStorage.getItem("carritoCafé")) || [];

const listaCarrito = document.getElementById("lista-carrito");
const totalElemento = document.getElementById("total");
const contadorElemento = document.getElementById("contador");
const btnVaciar = document.getElementById("vaciar");

const formatoCOP = new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    minimumFractionDigits: 0
});

function renderizarCatalogo(listaProductos, idContenedor) {
    const contenedor = document.getElementById(idContenedor);
    contenedor.innerHTML = "";

    listaProductos.forEach((producto) => {
        const tarjeta = document.createElement("article");
        tarjeta.classList.add("tarjeta");

        tarjeta.innerHTML = `
            <img src="${producto.imagen}" alt="${producto.nombre}">
            <div class="tarjeta__cuerpo">
                <h3>${producto.nombre}</h3>
                <p>${producto.descripcion}</p>
                <span class="precio">${formatoCOP.format(producto.precio)} · ${producto.presentacion}</span>
                <button class="btn-primario btn-agregar" data-id="${producto.id}">Agregar al carrito</button>
            </div>
        `;

        const boton = tarjeta.querySelector(".btn-agregar");
        boton.addEventListener("click", () => agregarAlCarrito(producto));

        contenedor.appendChild(tarjeta);
    });
}

function agregarAlCarrito(producto) {
    const itemExistente = carrito.find((item) => item.id === producto.id);

    if (itemExistente) {
        itemExistente.cantidad += 1;
    } else {
        carrito.push({ ...producto, cantidad: 1 });
    }

    guardarYActualizar();
}

function guardarYActualizar() {
    sessionStorage.setItem("carritoCafé", JSON.stringify(carrito));
    actualizarVistaCarrito();
}

function actualizarVistaCarrito() {
    listaCarrito.innerHTML = "";
    let total = 0;
    let totalItems = 0;

    carrito.forEach((item, index) => {
        total += item.precio * item.cantidad;
        totalItems += item.cantidad;

        const li = document.createElement("li");
        li.classList.add("item-carrito");
        li.innerHTML = `
            <span>${item.nombre} (x${item.cantidad})</span>
            <div>
                <strong>${formatoCOP.format(item.precio * item.cantidad)}</strong>
                <button class="btn-eliminar" data-index="${index}">X</button>
            </div>
        `;

        li.querySelector(".btn-eliminar").addEventListener("click", () => {
            eliminarDelCarrito(index);
        });

        listaCarrito.appendChild(li);
    });

    totalElemento.textContent = formatoCOP.format(total);
    contadorElemento.textContent = totalItems;
}

function eliminarDelCarrito(index) {
    carrito.splice(index, 1);
    guardarYActualizar();
}

btnVaciar.addEventListener("click", () => {
    carrito = [];
    guardarYActualizar();
});

document.addEventListener("DOMContentLoaded", () => {
    renderizarCatalogo(productosRest1, "rest1");
    renderizarCatalogo(productosRest2, "rest2");
    renderizarCatalogo(productosRest3, "rest3");
    actualizarVistaCarrito();
});