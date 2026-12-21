// Inspector de localStorage (length, key y getItem)
function mostrarContenido() {
  let lista = document.querySelector('#claves');
  lista.innerHTML = '';
  for (let i = 0; i < localStorage.length; i++) {
    let clave = localStorage.key(i);
    let item = document.createElement('li');
    item.textContent = clave + ' = ' + localStorage.getItem(clave);
    lista.appendChild(item);
  }
  document.querySelector('#cantidad').textContent = 'Elementos guardados: ' + localStorage.length;
}

document.querySelector('#guardar').addEventListener('click', () => {
  localStorage.setItem('curso', '2º DAW');
  localStorage.setItem('modulo', 'DWEC');
  localStorage.setItem('alumno', JSON.stringify({ nombre: 'Ana', nota: 8 }));
  mostrarContenido();
});
document.querySelector('#ver').addEventListener('click', mostrarContenido);
document.querySelector('#limpiar').addEventListener('click', () => {
  localStorage.clear();
  mostrarContenido();
});
mostrarContenido();
