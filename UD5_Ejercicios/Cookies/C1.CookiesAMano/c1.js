
function crearCookie(nombre, valor, dias){
 let caduca = new Date();
 caduca.setDate(caduca.getDate() + dias);
 document.cookie =nombre+ '=' + encodeURIComponent(valor) +
 ';expires=' + caduca.toUTCString()+ ';path/';
}

function leerCookie(nombre){
    let partes =document.cookie.split('; ');
    for (let i=0; i<partes.length; i++){
        let trozo =partes[i].split('=');
        if (trozo[0]===nombre){
            return decodeURIComponent(trozo[1]);
        }

    }
    return null;
}

function borrarCookie(nombre){
    //let fecha=new Date();
    //fecha.setTime(fecha.getTime() - (7*24*60*60*1000)); //Restar 7 días
    //document.cookie =nombre+ '= ;expires='+fecha.toUTCString+'';path/';

     document.cookie =nombre+ '= ;expires=Thu, 01 Jan 1970 00:00:00 GMT;path/';

}

document.querySelector('#crear').addEventListener('click',()=>{
    crearCookie(document.querySelector('#clave').value, 
    document.querySelector('#valor').value,7);
    document.querySelector('#salida').textContent='Cookie creada';

}
);

document.querySelector('#leer').addEventListener('click',()=>{
    let valor =leerCookie(document.querySelector('#clave').value);
    if (valor ===null){
        document.querySelector('#salida').textContent='No existe esa cookie';
    }else{
        document.querySelector('#salida').textContent='Valor: '+ valor;
    }
});

document.querySelector('#borrar').addEventListener('click',()=>{
    borrarCookie(document.querySelector('#clave').value);
    document.querySelector('#salida').textContent='Cookie borrada';

}
);
