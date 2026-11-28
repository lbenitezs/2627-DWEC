// RA6 · DOM

// Crea una tarjeta por cada producto en #catalogo.
function crearCatalogo() {
  let catalogo = document.querySelector('#catalogo');
  catalogo.innerHTML = '';

  for (let i = 0; i < PRODUCTOS.length; i++) {
    let tarjeta = document.createElement('div');
    tarjeta.classList.add('producto');
    tarjeta.dataset.nombre = PRODUCTOS[i].nombre;

    let nombre = document.createElement('span');
    nombre.classList.add('nombre');
    nombre.textContent = PRODUCTOS[i].nombre;

    let precio = document.createElement('span');
    precio.classList.add('precio');
    precio.textContent = formatearPrecio(PRODUCTOS[i].precio);

    let boton = document.createElement('button');
    boton.classList.add('anadir');
    boton.dataset.nombre = PRODUCTOS[i].nombre;
    boton.textContent = 'Añadir';

    tarjeta.appendChild(nombre);
    tarjeta.appendChild(precio);
    tarjeta.appendChild(boton);
    catalogo.appendChild(tarjeta);
  }
}

// Dibuja las líneas del carrito en #lineas (sustituye lo que hubiera).
function mostrarLineas(lineas) {
  let lista = document.querySelector('#lineas');
  lista.innerHTML = '';

  if (lineas.length === 0) {
    let vacio = document.createElement('li');
    vacio.classList.add('vacio');
    vacio.textContent = 'El carrito está vacío';
    lista.appendChild(vacio);
    return;
  }

  for (let i = 0; i < lineas.length; i++) {
    let item = document.createElement('li');
    item.classList.add('linea');
    item.dataset.nombre = lineas[i].nombre;
    item.textContent = lineas[i].cantidad + ' × ' + lineas[i].nombre;

    let restar = document.createElement('button');
    restar.classList.add('restar');
    restar.dataset.nombre = lineas[i].nombre;
    restar.textContent = '−';

    let quitar = document.createElement('button');
    quitar.classList.add('quitar');
    quitar.dataset.nombre = lineas[i].nombre;
    quitar.textContent = '✕';

    item.appendChild(restar);
    item.appendChild(quitar);
    lista.appendChild(item);
  }
}

// Escribe en #info el resumen del pedido (y el producto más caro, si hay).
function mostrarTotal(articulos, centimos, masCaro) {
  let texto = articulos + ' artículos · ' + formatearPrecio(centimos);
  if (masCaro) {
    texto += ' · Más caro: ' + masCaro;
  }
  document.querySelector('#info').textContent = texto;
}

// Solo los productos cuyos nombres están en la lista tienen la clase "en-carrito".
function marcarEnCarrito(nombres) {
  let productos = document.querySelectorAll('.producto');
  for (let i = 0; i < productos.length; i++) {
    if (nombres.includes(productos[i].dataset.nombre)) {
      productos[i].classList.add('en-carrito');
    } else {
      productos[i].classList.remove('en-carrito');
    }
  }
}

// Muestra u oculta el aviso de descuento (#promo).
function mostrarPromo(porcentaje) {
  let promo = document.querySelector('#promo');
  if (porcentaje > 0) {
    promo.textContent = 'Descuento del ' + porcentaje + ' % aplicado';
    promo.hidden = false;
  } else {
    promo.textContent = '';
    promo.hidden = true;
  }
}

// Dibuja en #pedidos el historial de pedidos confirmados (sustituye lo que hubiera).
function mostrarPedidos(pedidos) {
  let lista = document.querySelector('#pedidos');
  lista.innerHTML = '';
  for (let i = 0; i < pedidos.length; i++) {
    let item = document.createElement('li');
    item.classList.add('pedido-hecho');
    item.textContent = pedidos[i].cliente + ' · mesa ' + pedidos[i].mesa + ' · ' + formatearPrecio(pedidos[i].total);
    lista.appendChild(item);
  }
}
