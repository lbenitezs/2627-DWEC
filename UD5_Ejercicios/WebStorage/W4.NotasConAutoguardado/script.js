// Notas con autoguardado (evento input)
let notas = document.querySelector('#notas');
let estado = document.querySelector('#estado');

let guardada = localStorage.getItem('nota');
if (guardada !== null) {
  notas.value = guardada;
  estado.textContent = 'Nota recuperada.';
}

notas.addEventListener('input', () => {
  localStorage.setItem('nota', notas.value);
  estado.textContent = 'Guardado a las ' + new Date().toLocaleTimeString('es-ES');
});

document.querySelector('#borrar').addEventListener('click', () => {
  localStorage.removeItem('nota');
  notas.value = '';
  estado.textContent = 'Nota borrada.';
});
