// Lista de tareas con persistencia (localStorage)
// 1. Seleccionamos los elementos
const formulario = document.querySelector('#formulario');
const campo = document.querySelector('#nuevaTarea');
const lista = document.querySelector('#lista');
const contador = document.querySelector('#contador');

// 2. El "modelo": un array de objetos. La pantalla se dibuja a partir de él.
let tareas = [];

// 3. Guardar y cargar (JSON + localStorage)
function guardarTareas() {
  localStorage.setItem('tareas', JSON.stringify(tareas));
}

function cargarTareas() {
  const texto = localStorage.getItem('tareas');
  if (texto === null) {
    return [];
  }
  return JSON.parse(texto);
}

// 4. Crea un <li> a partir de un objeto tarea
function crearTarea(tarea) {
  const li = document.createElement('li');
  li.classList.toggle('completada', tarea.hecha);

  const casilla = document.createElement('input');
  casilla.type = 'checkbox';
  casilla.checked = tarea.hecha;

  const span = document.createElement('span');
  span.textContent = tarea.texto;

  const btnEliminar = document.createElement('button');
  btnEliminar.textContent = 'Eliminar';

  casilla.addEventListener('change', () => {
    tarea.hecha = casilla.checked;
    li.classList.toggle('completada', tarea.hecha);
    guardarTareas();
    mostrarContador();
  });

  btnEliminar.addEventListener('click', () => {
    tareas = tareas.filter((t) => t !== tarea);
    li.remove();
    guardarTareas();
    mostrarContador();
  });

  li.append(casilla, span, btnEliminar);
  return li;
}

// 5. Contador de tareas pendientes
function mostrarContador() {
  const pendientes = tareas.filter((t) => !t.hecha).length;
  contador.textContent = 'Pendientes: ' + pendientes + ' de ' + tareas.length;
}

// 6. Añadir una tarea al enviar el formulario
formulario.addEventListener('submit', (evento) => {
  evento.preventDefault();

  const texto = campo.value.trim();
  if (texto === '') return;

  const tarea = { texto: texto, hecha: false };
  tareas.push(tarea);
  lista.append(crearTarea(tarea));
  guardarTareas();
  mostrarContador();

  campo.value = '';
  campo.focus();
});

// 7. Borrar las completadas (con confirmación)
document.querySelector('#borrar-completadas').addEventListener('click', () => {
  if (confirm('¿Borrar las tareas completadas?')) {
    tareas = tareas.filter((t) => !t.hecha);
    guardarTareas();
    lista.innerHTML = '';
    tareas.forEach((t) => lista.append(crearTarea(t)));
    mostrarContador();
  }
});

// 8. Al cargar la página recuperamos lo guardado
tareas = cargarTareas();
tareas.forEach((t) => lista.append(crearTarea(t)));
mostrarContador();
