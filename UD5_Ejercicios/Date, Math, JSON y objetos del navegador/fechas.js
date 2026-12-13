// Sesión 30 · F1–F7 — SOLUCIÓN (para el profesorado)

// F1
function saludoSegunHora(fecha) {
  let hora = fecha.getHours();
  if (hora < 12) {
    return 'Buenos días';
  } else if (hora < 20) {
    return 'Buenas tardes';
  } else {
    return 'Buenas noches';
  }
}

// F2
function calcularEdad(nacimiento, hoy) {
  let edad = hoy.getFullYear() - nacimiento.getFullYear();
  let cumpleEsteAnio = new Date(hoy.getFullYear(), nacimiento.getMonth(), nacimiento.getDate());
  if (hoy < cumpleEsteAnio) {
    edad--;
  }
  return edad;
}

// F3
function diasHasta(destino, hoy) {
  let milisegundosPorDia = 24 * 60 * 60 * 1000;
  return Math.round((destino - hoy) / milisegundosPorDia);
}

// F4
function fechaLarga(fecha) {
  let dias = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  let meses = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  return dias[fecha.getDay()] + ', ' + fecha.getDate() + ' de ' + meses[fecha.getMonth()] + ' de ' + fecha.getFullYear();
}

// F5
function redondear(numero, decimales) {
  let factor = Math.pow(10, decimales);
  return Math.round(numero * factor) / factor;
}

// F6
function estadisticas(numeros) {
  let suma = 0;
  for (let i = 0; i < numeros.length; i++) {
    suma += numeros[i];
  }
  return {
    maximo: Math.max(...numeros),
    minimo: Math.min(...numeros),
    media: Math.round(suma / numeros.length * 100) / 100
  };
}

// F7
function numeroAleatorio(minimo, maximo) {
  return Math.floor(Math.random() * (maximo - minimo + 1)) + minimo;
}
