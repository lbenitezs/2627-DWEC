// W1 · Contador persistente
// #sumar suma 1 a #contador y guarda el valor en localStorage (clave 'clics').
// Al recargar, sigue igual.#reiniciar lo deja a 0 y elimina la clave. 
// Recuerda: getItem devuelve texto o null.

//1.Inicializar contador
let contador= document.querySelector('#contador'); //busca en el html el elemento contador para modificar  lo que muestra
let clics= Number(localStorage.getItem('clics')); //null -->0 Revisa el navegador si tiene guardado algun valor previo bajo la clave 'clics'
contador.textContent=clics; //Muestra el valor de clics en pantalla dentro de contador

//2.Botón sumar
document.querySelector('#sumar').addEventListener('click',()=>{
    clics ++;
    contador.textContent=clics;
    localStorage.setItem('clics',clics); //Guarda el nuevo valor y actualiza el valor en la memoria del navegador
}
);

//Botón reiniciar
document.querySelector('#reiniciar').addEventListener('click',()=>{
    clics= 0;
    contador.textContent=clics;
    
    localStorage.removeItem('clics') //Borra la memoria del navegador
}
);