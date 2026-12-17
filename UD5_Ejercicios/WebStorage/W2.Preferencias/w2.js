// W2 · Preferencias de usuario
// Al enviar #preferencias guarda UN objeto { nombre, tema, tamano } 
// en localStorage (clave 'preferencias', en JSON).
// Aplica: #saludo «Hola, Luis», clase 'oscuro' y clase 'grande' en el body.
// Al cargar: si hay preferencias, aplícalas y rellena el formulario;
//  si no, «Aún no has guardado preferencias».
// #olvidar elimina las preferencias y recarga la página.

let nombre= document.querySelector('#nombre');
let tema= document.querySelector('#tema');
let tamano= document.querySelector('#tamano');

function aplicar(preferencias){
    document.querySelector('#saludo').textContent= 'Hola, ' +preferencias.nombre;
    document.body.classList.toggle('oscuro',preferencias.tema=== 'oscuro'); 
    // Añade o quita la clase CSS oscuro en el cuerpo de la página solo si el usuario lo selecciona.
    document.body.classList.toggle('grande',preferencias.tamano=== 'grande');
}

let guardado =localStorage.getItem('preferencias');
if (guardado !== null){
    //Si existen datos, los convierte de texto JSON a un objeto JS, rellena los campos automáticamente.
    let preferencias =JSON.parse (guardado);
    nombre.value= preferencias.nombre;
    tema.value= preferencias.tema;
    tamano.value= preferencias.tamano;
    aplicar(preferencias);
}else{
    document.querySelector('#saludo').textContent='Aún no hay preferencias';
}

document.querySelector('#preferencias').addEventListener('submit', (evento)=>{
    evento.preventDefault(); //evita que la pag se recargue por defecto al enviar el formulario
    let preferencias={
        nombre:nombre.value.trim(),
        tema: tema.value,
        tamano: tamano.value,
       }

    localStorage.setItem('preferencias', JSON.stringify(preferencias));
    //Convierte el objeto en un texto plano y lo guarda en el navegador
    aplicar(preferencias);
});

document.querySelector('#olvidar').addEventListener('click',()=>{
    localStorage.removeItem('preferencias');
    location.reload();
});

