// ---------------------------------------------------------------
// app.js · Une las piezas de los cuatro apartados. NO lo modifiques.
// ---------------------------------------------------------------

let lienzo = null;                 // objeto Lienzo (apartado RA4)
let colorActual = PALETA[0].hex;   // color con el que se pinta

/** Actualiza el texto de información con los datos del lienzo. */
function actualizarInfo() {
  const porcentaje = lienzo.porcentaje();
  mostrarInfo(lienzo.contarPintadas(), porcentaje, etiquetaProgreso(porcentaje));
}

/** Pinta una celda del dibujo (en el objeto Lienzo y en pantalla). */
function pintarEnCelda(celda) {
  const fila = Number(celda.dataset.fila);
  const columna = Number(celda.dataset.columna);
  if (lienzo.pintar(fila, columna, colorActual)) {
    pintarCelda(celda, colorActual);
    actualizarInfo();
  }
}

/** Cambia el color con el que se pinta. */
function seleccionarColor(hex) {
  colorActual = hex;
  marcarColorActivo(hex);
}

/** Crea un lienzo nuevo (se llama al enviar el formulario). */
function nuevoLienzo(n, nombre) {
  lienzo = new Lienzo(n);
  crearCuadricula(n);
  document.querySelector('#titulo').textContent = nombre;
  actualizarInfo();
}

/** Ejecuta un paso del arranque; si falla, avisa en la consola y sigue con el resto. */
function intentar(paso, accion) {
  try {
    accion();
  } catch (error) {
    console.error('Falta algo por implementar en «' + paso + '»: ' + error.message);
  }
}

intentar('paleta', () => { crearPaleta(); seleccionarColor(colorActual); });
intentar('lienzo', () => nuevoLienzo(8, 'Sin título'));
intentar('eventos', () => iniciarEventos());
