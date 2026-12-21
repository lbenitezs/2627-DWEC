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

let aviso = document.querySelector('#aviso');

// Si ya aceptó antes, no mostramos el aviso
if (leerCookie('aviso') === 'aceptado') {
  aviso.hidden = true;
}

document.querySelector('#aceptar').addEventListener('click', () => {
  crearCookie('aviso', 'aceptado', 365);
  aviso.hidden = true;
});

document.querySelector('#olvidar').addEventListener('click', () => {
  borrarCookie('aviso');
  aviso.hidden = false;
});
