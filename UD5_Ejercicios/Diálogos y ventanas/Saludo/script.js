// Saludo y confirmación (UD5) 
function pedirNombre() {
  let nombre = prompt('¿Cómo te llamas?');
  if (nombre === null || nombre.trim() === '') {
    nombre = 'desconocido';
  }
  document.querySelector('#saludo').textContent = 'Hola, ' + nombre.trim();
}

pedirNombre();
document.querySelector('#cambiar').addEventListener('click', pedirNombre);

// Un único listener sobre la lista (delegación de eventos)
document.querySelector('#lista').addEventListener('click', (evento) => {
  if (evento.target.classList.contains('borrar')) {
    let item = evento.target.parentElement;
    let texto = item.querySelector('span').textContent;
    if (confirm('¿Borrar «' + texto + '»?')) {
      item.remove();
    }
  }
});
