// Ventana secundaria (UD5) 
document.querySelector('#enviar').addEventListener('click', () => {
  let texto = document.querySelector('#texto').value;
  window.opener.document.querySelector('#mensaje').textContent = texto;
});

document.querySelector('#cerrar').addEventListener('click', () => window.close());
