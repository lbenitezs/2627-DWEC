// RA4 · Funciones, arrays y objetos

// Busca un color de la paleta por su nombre (undefined si no existe).
function buscarColor(nombre) {
  for (let i = 0; i < PALETA.length; i++) {
    if (PALETA[i].nombre === nombre) {
      return PALETA[i];
    }
  }
  return undefined;
}

// Lienzo de n x n celdas: cada celda es null (sin pintar) o un color.
class Lienzo {
  constructor(n) {
    this.n = n;
    this.celdas = [];
    this.limpiar();
  }

  dentro(fila, columna) {
    return Number.isInteger(fila) && Number.isInteger(columna) &&
      fila >= 0 && fila < this.n && columna >= 0 && columna < this.n;
  }

  pintar(fila, columna, hex) {
    if (!this.dentro(fila, columna)) {
      return false;
    }
    this.celdas[fila][columna] = hex;
    return true;
  }

  borrar(fila, columna) {
    if (!this.dentro(fila, columna)) {
      return false;
    }
    this.celdas[fila][columna] = null;
    return true;
  }

  // Deja todas las celdas sin pintar.
  limpiar() {
    this.celdas = [];
    for (let i = 0; i < this.n; i++) {
      let fila = [];
      for (let j = 0; j < this.n; j++) {
        fila.push(null);
      }
      this.celdas.push(fila);
    }
  }

  contarPintadas() {
    let total = 0;
    for (let i = 0; i < this.n; i++) {
      for (let j = 0; j < this.n; j++) {
        if (this.celdas[i][j] !== null) {
          total++;
        }
      }
    }
    return total;
  }

  porcentaje() {
    return Math.round(this.contarPintadas() * 100 / (this.n * this.n));
  }
}
