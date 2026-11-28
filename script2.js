const productosRest1 = [
    {
        id: "p001",
        nombre: "Hamburguesa clásica",
        precio: 18000,
        presentacion: "125 g de carne",
        descripcion: "Carne, queso, lechuga, tomate y salsas.",
        imagen: "https://chatgpt.com/a1795c36-33bc-4684-8e7f-3048671dd44d"
    },
    {
        id: "p002",
        nombre: "Hamburguesa doble",
        precio: 25000,
        presentacion: "250 g de carne",
        descripcion: "Doble carne, doble queso y tocineta.",
        imagen: "https://chatgpt.com/af74e05f-ecff-475b-861e-0f9359e02c9a"
    },
    {
        id: "p003",
        nombre: "Hamburguesa BBQ",
        precio: 23000,
        presentacion: "125 g de carne",
        descripcion: "Carne, aros de cebolla, queso y salsa BBQ.",
        imagen: "https://chatgpt.com/5a81bcc5-58ea-4e10-a1c0-78e01af2ca68"
    }
];

const productosRest2 = [
    {
        id: "p004",
        nombre: "Pizza hawaiana",
        precio: 22000,
        presentacion: "4, 6 y 8 porcionmes",
        descripcion: "Jamón, piña y queso mozzarella.",
        imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkJA_CrAg-5niWLGRvjdf_rbjwF9kvGKQfaP8ynZs2-Hw193bdr0kB9hIY&s=10"
    },
    {
        id: "p005",
        nombre: "Pizza pepperoni",
        precio: 24000,
        presentacion: "4, 6 y 8 porciones",
        descripcion: "Pepperoni, queso mozzarella y salsa de tomate.",
        imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuU0FpaW00_xOXHAUzB4MVv9UkVtvY-4WxStbWKwEvkw&s=10"
    },
    {
        id: "p006",
        nombre: "Pizza tres carnes",
        precio: 28000,
        presentacion: "4, 6 y 8 porciones",
        descripcion: "Jamón, pepperoni, tocineta y queso.",
        imagen: "https://eliteapartments.co/wp-content/uploads/2023/10/Disfrutar-del-mejor-cafe-en-una-finca-montanera-Quimbaya.jpg"
    }
];

const productosRest3 = [
    {
        id: "p007",
        nombre: "Pollo crocante",
        precio: 22000,
        presentacion: "1-3 personas",
        descripcion: "Tres piezas de pollo apanado con papas fritas.",
        imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkJA_CrAg-5niWLGRvjdf_rbjwF9kvGKQfaP8ynZs2-Hw193bdr0kB9hIY&s=10"
    },
    {
        id: "p008",
        nombre: "Alitas BBQ",
        precio: 20000,
        presentacion: "2-3 personas",
        descripcion: "Seis alitas de pollo bañadas en salsa BBQ.",
        imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuU0FpaW00_xOXHAUzB4MVv9UkVtvY-4WxStbWKwEvkw&s=10"
    },
    {
        id: "p009",
        nombre: "Nuggets de pollo",
        precio: 17000,
        presentacion: "2-3 personas",
        descripcion: "Diez nuggets acompañados de papas fritas.",
        imagen: "https://eliteapartments.co/wp-content/uploads/2023/10/Disfrutar-del-mejor-cafe-en-una-finca-montanera-Quimbaya.jpg"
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