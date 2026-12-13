// Ventana principal (UD5) 
let ayuda = null;

document.querySelector('#abrir').addEventListener('click', () => {
  ayuda = window.open('secundaria.html', 'ayuda', 'width=420,height=320');
  if (ayuda === null) {
    document.querySelector('#estado').textContent = 'El navegador ha bloqueado la ventana.';
  } else {
    document.querySelector('#estado').textContent = 'Ventana de ayuda abierta.';
  }
});

document.querySelector('#cerrar-hija').addEventListener('click', () => {
  if (ayuda !== null && !ayuda.closed) {
    ayuda.close();
    document.querySelector('#estado').textContent = 'Ventana de ayuda cerrada.';
  }
});
