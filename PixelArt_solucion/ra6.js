// RA6 · DOM

// Crea las n x n celdas del lienzo, sustituyendo las que hubiera.
function crearCuadricula(n) {
  let zona = document.querySelector('#lienzo');
  zona.innerHTML = '';
  zona.style.setProperty('--n', n);

  for (let fila = 0; fila < n; fila++) {
    for (let columna = 0; columna < n; columna++) {
      let celda = document.createElement('div');
      celda.classList.add('celda');
      celda.dataset.fila = fila;
      celda.dataset.columna = columna;
      zona.appendChild(celda);
    }
  }
}

// Crea una muestra de color en #paleta por cada color de PALETA.
function crearPaleta() {
  let paleta = document.querySelector('#paleta');
  paleta.innerHTML = '';

  for (let i = 0; i < PALETA.length; i++) {
    let muestra = document.createElement('div');
    muestra.classList.add('muestra');
    muestra.dataset.hex = PALETA[i].hex;
    muestra.title = PALETA[i].nombre;
    muestra.style.backgroundColor = PALETA[i].hex;
    paleta.appendChild(muestra);
  }
}

// Solo la muestra del color indicado queda con la clase "activa".
function marcarColorActivo(hex) {
  let muestras = document.querySelectorAll('.muestra');
  for (let i = 0; i < muestras.length; i++) {
    if (muestras[i].dataset.hex === hex) {
      muestras[i].classList.add('activa');
    } else {
      muestras[i].classList.remove('activa');
    }
  }
}

// Pinta la celda de ese color; con null la deja sin pintar.
function pintarCelda(celda, hex) {
  if (hex === null) {
    celda.style.backgroundColor = '';
    celda.classList.remove('pintada');
  } else {
    celda.style.backgroundColor = hex;
    celda.classList.add('pintada');
  }
}

// Escribe en #info el resumen del dibujo.
function mostrarInfo(pintadas, porcentaje, etiqueta) {
  document.querySelector('#info').textContent =
    pintadas + ' celdas pintadas · ' + porcentaje + ' % · ' + etiqueta;
}
