// localStorage (permanente) frente a sessionStorage (solo esta pestaña)
let total = Number(localStorage.getItem('visitasTotal')) + 1;
let sesion = Number(sessionStorage.getItem('visitasSesion')) + 1;
localStorage.setItem('visitasTotal', total);
sessionStorage.setItem('visitasSesion', sesion);

document.querySelector('#total').textContent = 'Visitas totales (localStorage): ' + total;
document.querySelector('#sesion').textContent = 'Visitas en esta pestaña (sessionStorage): ' + sesion;

document.querySelector('#borrar').addEventListener('click', () => {
  localStorage.removeItem('visitasTotal');
  sessionStorage.removeItem('visitasSesion');
  location.reload();
});
