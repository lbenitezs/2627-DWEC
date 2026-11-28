// RA2 · Variables, operadores, decisiones y bucles

// Convierte el texto de un campo en un número entero positivo (o null).
function convertirTamano(texto) {
  let numero = Number(texto);
  if (texto.trim() === '' || !Number.isInteger(numero) || numero <= 0) {
    return null;
  }
  return numero;
}

// Devuelve 'Vacío', 'Poco', 'Medio', 'Casi lleno' o 'Lleno' según el porcentaje.
function etiquetaProgreso(porcentaje) {
  if (porcentaje === 0) {
    return 'Vacío';
  } else if (porcentaje <= 33) {
    return 'Poco';
  } else if (porcentaje <= 66) {
    return 'Medio';
  } else if (porcentaje < 100) {
    return 'Casi lleno';
  } else {
    return 'Lleno';
  }
}
