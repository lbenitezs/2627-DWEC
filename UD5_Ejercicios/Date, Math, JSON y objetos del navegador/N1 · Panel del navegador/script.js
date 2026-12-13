// Panel del navegador (UD5)
function mostrarTamano() {
  document.querySelector('#ancho').textContent = window.innerWidth + ' px';
  document.querySelector('#alto').textContent = window.innerHeight + ' px';
}

document.querySelector('#idioma').textContent = navigator.language;
document.querySelector('#conexion').textContent = navigator.onLine ? 'En línea' : 'Sin conexión';
document.querySelector('#url').textContent = location.href;
document.querySelector('#servidor').textContent = location.hostname;
document.querySelector('#ruta').textContent = location.pathname;
document.querySelector('#historial').textContent = history.length;
mostrarTamano();

window.addEventListener('resize', mostrarTamano);
document.querySelector('#atras').addEventListener('click', () => history.back());
document.querySelector('#recargar').addEventListener('click', () => location.reload());
