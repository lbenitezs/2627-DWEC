// RA5 · Eventos y formularios

function validarCliente(texto) {
  if (texto === '') {
    return 'El nombre es obligatorio.';
  }
  if (texto.length < 3 || texto.length > 20) {
    return 'El nombre debe tener entre 3 y 20 caracteres.';
  }
  return '';
}

// La propina es opcional: vacío vale; si se escribe, entero de 0 a 30.
function validarPropina(texto) {
  if (texto === '') {
    return '';
  }
  let n = Number(texto);
  if (isNaN(n) || !Number.isInteger(n)) {
    return 'La propina debe ser un número entero.';
  }
  if (n < 0 || n > 30) {
    return 'La propina debe estar entre 0 y 30.';
  }
  return '';
}

function validarMesa(texto) {
  if (texto === '') {
    return 'La mesa es obligatoria.';
  }
  let n = Number(texto);
  if (isNaN(n) || !Number.isInteger(n)) {
    return 'Escribe un número entero.';
  }
  if (n < 1 || n > 20) {
    return 'La mesa debe estar entre 1 y 20.';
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
  if (campo.name === 'cliente') {
    error = validarCliente(campo.value.trim());
  } else if (campo.name === 'mesa') {
    error = validarMesa(campo.value.trim());
  } else if (campo.name === 'propina') {
    error = validarPropina(campo.value.trim());
  }
  mostrarError(campo, error);
  return error === '';
}

function iniciarEventos() {
  let form = document.querySelector('#confirmacion');
  let catalogo = document.querySelector('#catalogo');
  let lineas = document.querySelector('#lineas');
  let cliente = document.querySelector('#cliente');
  let mesa = document.querySelector('#mesa');
  let propina = document.querySelector('#propina');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    let ok1 = validarCampo(cliente);
    let ok2 = validarCampo(mesa);
    let ok3 = validarCampo(propina);
    if (!ok1 || !ok2 || !ok3) {
      return;
    }
    let extra = 0;
    if (propina.value.trim() !== '') {
      extra = Number(propina.value.trim());
    }
    confirmarPedido(cliente.value.trim(), Number(mesa.value.trim()), extra);
    form.reset();
    mostrarError(cliente, '');
    mostrarError(mesa, '');
    mostrarError(propina, '');
  });

  // Las tarjetas y las líneas se crean después: un único listener en cada contenedor.
  catalogo.addEventListener('click', function (e) {
    if (e.target.classList.contains('anadir')) {
      agregarAlCarrito(e.target.dataset.nombre, 1);
    }
  });

  lineas.addEventListener('click', function (e) {
    if (e.target.classList.contains('quitar')) {
      quitarDelCarrito(e.target.dataset.nombre);
    } else if (e.target.classList.contains('restar')) {
      quitarDelCarrito(e.target.dataset.nombre, 1);
    }
  });
}
