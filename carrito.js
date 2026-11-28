
// Recuperar los productos guardados (Cambiado a "carritoCafé" para que coincida con tu catálogo)
let carrito = JSON.parse(
    sessionStorage.getItem("carritoCafé")
) || [];

// Precio del domicilio
let costoDomicilio = 5000;

// Mostrar precios en pesos colombianos
function pesos(numero) {
    return "$" + numero.toLocaleString("es-CO");
}

// Guardar el carrito
function guardarCarrito() {
    sessionStorage.setItem(
        "carritoCafé",
        JSON.stringify(carrito)
    );

    mostrarCarrito();
}

// Mostrar los productos en pantalla
function mostrarCarrito() {

    let lista = document.getElementById("lista-carrito");

    lista.innerHTML = "";

    let subtotal = 0;
    let cantidadTotal = 0;

    carrito.forEach(function(producto) {

        let precio = Number(producto.precio);
        let cantidad = Number(producto.cantidad);

        subtotal += precio * cantidad;
        cantidadTotal += cantidad;

        let tarjeta = document.createElement("div");

        tarjeta.className = "producto";

        tarjeta.innerHTML = `
            <div class="info-producto">

                <h3 class="nombre-producto"></h3>
                <p class="restaurante"></p>
                <p>Precio: ${pesos(precio)}</p>

                <div class="controles-producto">

                    <button class="menos">-</button>

                    <span>${cantidad}</span>

                    <button class="mas">+</button>

                    <button class="eliminar">
                        Eliminar
                    </button>

                </div>

                <p>
                    Total producto:
                    ${pesos(precio * cantidad)}
                </p>

            </div>
        `;

        tarjeta.querySelector(".nombre-producto").textContent =
            producto.nombre;

        tarjeta.querySelector(".restaurante").textContent =
            producto.restaurante || "Restaurante";

        // Disminuir cantidad
        tarjeta.querySelector(".menos").onclick = function() {
            cambiarCantidad(producto.id, -1);
        };

        // Aumentar cantidad
        tarjeta.querySelector(".mas").onclick = function() {
            cambiarCantidad(producto.id, 1);
        };

        // Eliminar producto
        tarjeta.querySelector(".eliminar").onclick = function() {
            eliminarProducto(producto.id);
        };

        lista.appendChild(tarjeta);

    });

    // Calcular domicilio
    let domicilio = 0;

    if (carrito.length > 0) {
        domicilio = costoDomicilio;
    }

    let total = subtotal + domicilio;

    // Mostrar resultados
    let contadorEl = document.getElementById("contador");
    if (contadorEl) contadorEl.textContent = "(" + cantidadTotal + ")";

    let cantidadProdEl = document.getElementById("cantidad-productos");
    if (cantidadProdEl) cantidadProdEl.textContent = cantidadTotal;

    let subtotalEl = document.getElementById("subtotal");
    if (subtotalEl) subtotalEl.textContent = pesos(subtotal);

    let domicilioEl = document.getElementById("domicilio");
    if (domicilioEl) domicilioEl.textContent = pesos(domicilio);

    let totalEl = document.getElementById("total");
    if (totalEl) totalEl.textContent = pesos(total);

    // Mostrar mensaje si no hay productos
    let carritoVacioEl = document.getElementById("carrito-vacio");
    if (carritoVacioEl) carritoVacioEl.hidden = carrito.length > 0;

    // Ocultar botón de vaciar si está vacío
    let vaciarCarritoEl = document.getElementById("vaciar-carrito");
    if (vaciarCarritoEl) vaciarCarritoEl.hidden = carrito.length === 0;

    // Desactivar confirmar si no hay productos
    let finalizarPedidoEl = document.getElementById("finalizar-pedido");
    if (finalizarPedidoEl) finalizarPedidoEl.disabled = carrito.length === 0;
}

// Cambiar cantidad de productos
function cambiarCantidad(id, cambio) {

    let producto = carrito.find(function(p) {
        return String(p.id) === String(id);
    });

    if (producto) {

        producto.cantidad += cambio;

        if (producto.cantidad <= 0) {
            eliminarProducto(id);
        } else {
            guardarCarrito();
        }

    }
}

// Eliminar producto
function eliminarProducto(id) {

    carrito = carrito.filter(function(producto) {
        return String(producto.id) !== String(id);
    });

    guardarCarrito();
}

// Vaciar carrito
let btnVaciar = document.getElementById("vaciar-carrito");
if (btnVaciar) {
    btnVaciar.onclick = function() {
        let respuesta = confirm("¿Estás seguro de vaciar el carrito?");
        if (respuesta) {
            carrito = [];
            guardarCarrito();
        }
    };
}

// Confirmar pedido
let formPedido = document.getElementById("formulario-pedido");
if (formPedido) {
    formPedido.onsubmit = function(evento) {

        evento.preventDefault();

        if (carrito.length === 0) {
            alert("Primero debes agregar productos.");
            return;
        }

        let nombre = document.getElementById("nombre").value.trim();
        let telefono = document.getElementById("telefono").value.trim();
        let correo = document.getElementById("correo").value.trim();
        let ciudad = document.getElementById("ciudad").value.trim();
        let barrio = document.getElementById("barrio").value.trim();
        let direccion = document.getElementById("direccion").value.trim();
        let indicaciones = document.getElementById("indicaciones").value.trim();
        let pago = document.getElementById("pago").value;

        let subtotal = 0;
        carrito.forEach(function(producto) {
            subtotal += producto.precio * producto.cantidad;
        });

        let total = subtotal + costoDomicilio;

        let pedido = {
            productos: carrito,
            total: total,
            fecha: new Date().toLocaleString("es-CO")
        };

        sessionStorage.setItem("ultimoPedido", JSON.stringify(pedido));

        let detalleConf = document.getElementById("detalle-confirmacion");
        if (detalleConf) {
            detalleConf.textContent =
                "Gracias " + nombre +
                ". Tu pedido de " + pesos(total) +
                " fue registrado como demostración. " +
                "Dirección: " + direccion + ", " +
                barrio + ", " + ciudad +
                ". Método de pago: " + pago + ".";
        }

        let confirmacionEl = document.getElementById("confirmacion");
        if (confirmacionEl) {
            confirmacionEl.hidden = false;
            confirmacionEl.focus();
        }

        let mensajeEl = document.getElementById("mensaje");
        if (mensajeEl) mensajeEl.textContent = "";

        carrito = [];
        guardarCarrito();
        this.reset();
    };
}

// Cargar carrito al abrir la página
mostrarCarrito();
