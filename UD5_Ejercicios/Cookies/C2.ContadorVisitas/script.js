// Cookies a mano
function crearCookie(nombre, valor, dias) {
  let caduca = new Date();
  caduca.setDate(caduca.getDate() + dias);
  document.cookie = nombre + '=' + encodeURIComponent(valor) + '; expires=' + caduca.toUTCString() + '; path=/';
}

function leerCookie(nombre) {
  let partes = document.cookie.split('; ');
  for (let i = 0; i < partes.length; i++) {
    let trozo = partes[i].split('=');
    if (trozo[0] === nombre) {
      return decodeURIComponent(trozo[1]);
    }
  }
  return null;
}

function borrarCookie(nombre) {
  document.cookie = nombre + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
}

// Cada vez que se abre la página sumamos una visita
let visitas = leerCookie('visitas');
if (visitas === null) {
  visitas = 1;
} else {
  visitas = Number(visitas) + 1;
}
crearCookie('visitas', visitas, 30);
document.querySelector('#visitas').textContent = 'Esta es tu visita número ' + visitas;

document.querySelector('#reiniciar').addEventListener('click', () => {
  borrarCookie('visitas');
  document.querySelector('#visitas').textContent = 'Contador reiniciado. Recarga la página.';
});
