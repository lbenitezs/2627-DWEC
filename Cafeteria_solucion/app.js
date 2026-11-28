// ---------------------------------------------------------------
// app.js · Une las piezas de los cuatro apartados. NO lo modifiques.
// ---------------------------------------------------------------

let carrito = null;   // objeto Carrito (apartado RA4)
let pedidos = [];     // historial de pedidos confirmados: { cliente, mesa, total }

/** Redibuja todo lo que depende del carrito. */
function actualizarPantalla() {
  mostrarLineas(carrito.lineas);
  mostrarTotal(carrito.contarArticulos(), carrito.total(), carrito.lineaMasCara());
  const nombres = [];
  for (let i = 0; i < carrito.lineas.length; i++) {
    nombres.push(carrito.lineas[i].nombre);
  }
  marcarEnCarrito(nombres);
  mostrarPromo(descuentoPorCantidad(carrito.contarArticulos()));
}

/** Añade unidades de un producto al carrito. */
function agregarAlCarrito(nombre, cantidad) {
  if (carrito.agregar(nombre, cantidad)) {
    actualizarPantalla();
  }
}

/** Quita un producto del carrito (todo, o solo cantidad unidades). */
function quitarDelCarrito(nombre, cantidad) {
  if (carrito.quitar(nombre, cantidad)) {
    actualizarPantalla();
  }
}

/** Confirma el pedido: lo guarda en el historial, anuncia en el título el total con propina y deja el carrito vacío. */
function confirmarPedido(cliente, mesa, propina) {
  const conPropina = Math.round(carrito.total() * (100 + propina) / 100);
  document.querySelector('#titulo').textContent =
    'Pedido de ' + cliente + ' · mesa ' + mesa + ' · ' + formatearPrecio(conPropina);
  pedidos.push({ cliente: cliente, mesa: mesa, total: conPropina });
  carrito.vaciar();
  actualizarPantalla();
  mostrarPedidos(pedidos);
}

/** Ejecuta un paso del arranque; si falla, avisa en la consola y sigue con el resto. */
function intentar(paso, accion) {
  try {
    accion();
  } catch (error) {
    console.error('Falta algo por implementar en «' + paso + '»: ' + error.message);
  }
}

intentar('carrito', () => { carrito = new Carrito(); });
intentar('catálogo', () => crearCatalogo());
intentar('pantalla', () => actualizarPantalla());
intentar('eventos', () => iniciarEventos());
