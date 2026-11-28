// RA5 · Eventos, formularios y validación

function validarNombre(texto) {
  if (texto === '') {
    return 'El nombre es obligatorio.';
  }
  if (texto.length < 3 || texto.length > 20) {
    return 'El nombre debe tener entre 3 y 20 caracteres.';
  }
  return '';
}

function validarTamano(texto) {
  if (texto === '') {
    return 'El tamaño es obligatorio.';
  }
  let n = Number(texto);
  if (isNaN(n) || !Number.isInteger(n)) {
    return 'Escribe un número entero.';
  }
  if (n < 4 || n > 24) {
    return 'El tamaño debe estar entre 4 y 24.';
  }
  return '';
}

// Escribe (o limpia) el error junto al campo y marca el campo como inválido.
function mostrarError(campo, texto) {
  document.querySelector('#error-' + campo.id).textContent = texto;
  if (texto !== '') {
    campo.classList.add('invalido');
  } else {
    campo.classList.remove('invalido');
  }
}

// Valida un campo según su name y muestra su error. Devuelve true si es válido.
function validarCampo(campo) {
  let error = '';
  if (campo.name === 'nombre') {
    error = validarNombre(campo.value.trim());
  } else if (campo.name === 'tamano') {
    error = validarTamano(campo.value.trim());
  }
  mostrarError(campo, error);
  return error === '';
}

function iniciarEventos() {
  let form = document.querySelector('#ajustes');
  let zona = document.querySelector('#lienzo');
  let paleta = document.querySelector('#paleta');
  let nombre = document.querySelector('#nombre');
  let tamano = document.querySelector('#tamano');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    let ok1 = validarCampo(nombre);
    let ok2 = validarCampo(tamano);
    if (!ok1 || !ok2) {
      return;
    }
    nuevoLienzo(Number(tamano.value.trim()), nombre.value.trim());
    form.reset();
    mostrarError(nombre, '');
    mostrarError(tamano, '');
  });

  // Las celdas se crean después: un único listener en el lienzo.
  zona.addEventListener('mousedown', function (e) {
    if (e.target.classList.contains('celda')) {
      pintarEnCelda(e.target);
    }
  });
  paleta.addEventListener('click', function (e) {
    if (e.target.classList.contains('muestra')) {
      seleccionarColor(e.target.dataset.hex);
    }
  });
}
