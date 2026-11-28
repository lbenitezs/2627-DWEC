// RA4 · Funciones, arrays y objetos

// Busca un producto por su nombre (undefined si no existe).
function buscarProducto(nombre) {
  for (let i = 0; i < PRODUCTOS.length; i++) {
    if (PRODUCTOS[i].nombre === nombre) {
      return PRODUCTOS[i];
    }
  }
  return undefined;
}

// Carrito de la compra: lineas es un array de { nombre, cantidad }.
class Carrito {
  constructor() {
    this.lineas = [];
  }

  // Añade cantidad unidades del producto; si ya estaba, suma a su línea.
  agregar(nombre, cantidad) {
    if (!Number.isInteger(cantidad) || cantidad < 1 || buscarProducto(nombre) === undefined) {
      return false;
    }
    for (let i = 0; i < this.lineas.length; i++) {
      if (this.lineas[i].nombre === nombre) {
        this.lineas[i].cantidad += cantidad;
        return true;
      }
    }
    this.lineas.push({ nombre: nombre, cantidad: cantidad });
    return true;
  }

  // Sin cantidad quita la línea completa; con cantidad resta unidades (y la línea desaparece al llegar a 0).
  quitar(nombre, cantidad) {
    if (cantidad !== undefined && (!Number.isInteger(cantidad) || cantidad < 1)) {
      return false;
    }
    let nuevas = [];
    let encontrada = false;
    for (let i = 0; i < this.lineas.length; i++) {
      let linea = this.lineas[i];
      if (linea.nombre !== nombre) {
        nuevas.push(linea);
      } else {
        encontrada = true;
        if (cantidad !== undefined && cantidad < linea.cantidad) {
          linea.cantidad -= cantidad;
          nuevas.push(linea);
        }
      }
    }
    this.lineas = nuevas;
    return encontrada;
  }

  vaciar() {
    this.lineas = [];
  }

  contarArticulos() {
    let total = 0;
    for (let i = 0; i < this.lineas.length; i++) {
      total += this.lineas[i].cantidad;
    }
    return total;
  }

  // Total en céntimos, con el descuento por cantidad aplicado.
  total() {
    let suma = 0;
    for (let i = 0; i < this.lineas.length; i++) {
      suma += buscarProducto(this.lineas[i].nombre).precio * this.lineas[i].cantidad;
    }
    let descuento = descuentoPorCantidad(this.contarArticulos());
    return Math.round(suma * (100 - descuento) / 100);
  }

  // Nombre del producto cuya línea suma más dinero (el primero si hay empate); null si no hay líneas.
  lineaMasCara() {
    let mejor = null;
    let mayor = 0;
    for (let i = 0; i < this.lineas.length; i++) {
      let importe = buscarProducto(this.lineas[i].nombre).precio * this.lineas[i].cantidad;
      if (importe > mayor) {
        mayor = importe;
        mejor = this.lineas[i].nombre;
      }
    }
    return mejor;
  }
}
