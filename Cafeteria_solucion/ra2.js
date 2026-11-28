// RA2 · Variables, operadores, decisiones y bucles

// Convierte el texto de un campo en una cantidad entera de 1 a 99 (o null).
function convertirCantidad(texto) {
  let numero = Number(texto);
  if (texto.trim() === '' || !Number.isInteger(numero) || numero < 1 || numero > 99) {
    return null;
  }
  return numero;
}

// Convierte céntimos en texto con euros: 350 -> '3,50 €'.
function formatearPrecio(centimos) {
  let euros = Math.floor(centimos / 100);
  let resto = centimos % 100;
  let textoResto = '';
  if (resto < 10) {
    textoResto = '0' + resto;
  } else {
    textoResto = String(resto);
  }
  return euros + ',' + textoResto + ' €';
}

// Porcentaje de descuento según los artículos del carrito.
function descuentoPorCantidad(articulos) {
  if (articulos >= 20) {
    return 15;
  } else if (articulos >= 10) {
    return 10;
  } else if (articulos >= 5) {
    return 5;
  } else {
    return 0;
  }
}
