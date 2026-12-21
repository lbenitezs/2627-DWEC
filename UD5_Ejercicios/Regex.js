//R1 · esCodigoPostal(texto) 
function esCodigoPostal(texto){
    return /^\d{5}$/.test(texto);
}
//R2.esTelefono(texto) 

function esTelefono(texto) { 

  return /^[6-9]\d{8}$/.test(texto); 

} 

//R3.esMatricula(texto) 

function esMatricula(texto) { 

  return /^\d{4}[BCDFGHJKLMNPRSTVWXYZ]{3}$/.test(texto); 

} 

//R4.esColorHex(texto) 

function esColorHex(texto) { 

  return /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(texto); 

} 

//R5.esFecha(texto) 

function esFecha(texto) { 

  return /^(0[1-9]|[12]\d|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/.test(texto); 

} 

//R6.esEmail(texto) 

function esEmail(texto) { 

  return /^[\w.-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,6}$/.test(texto); 

} 

//R7.esContrasenaSegura(texto) 

function esContrasenaSegura(texto) { 

  return texto.length >= 8 && /[A-Z]/.test(texto) && /[a-z]/.test(texto) && /\d/.test(texto); 

} 

//R8.contarPalabras(texto) 

function contarPalabras(texto) { 

  let palabras = texto.match(/\S+/g); 

  if (palabras === null) { 

    return 0; 

  } 

  return palabras.length; 

} 

//R9.soloDigitos(texto) 

function soloDigitos(texto) { 

  return texto.replace(/\D/g, ''); 

} 

//R10.ocultarNumeros(texto) 

function ocultarNumeros(texto) { 

  return texto.replace(/\d/g, '*'); 

} 

//R11.normalizarEspacios(texto) 

function normalizarEspacios(texto) { 

  return texto.trim().replace(/\s+/g, ' '); 

} 

//R12.extraerEtiquetas(texto) 

function extraerEtiquetas(texto) { 

  let etiquetas = texto.match(/#\w+/g); 

  if (etiquetas === null) { 

    return []; 

  } 

  return etiquetas; 

} 

//R13.fechaISOaEspanola(texto) 

function fechaISOaEspanola(texto) { 

  return texto.replace(/^(\d{4})-(\d{2})-(\d{2})$/, '$3/$2/$1'); 

} 

//R14.esDniValido(texto) 

function esDniValido(texto) { 

  if (!/^\d{8}[A-Z]$/.test(texto)) { 

    return false; 

  } 

  let numero = Number(texto.slice(0, 8)); 

  let letras = 'TRWAGMYFPDXBNJZSQVHLCKE'; 

  return texto[8] === letras[numero % 23]; 

} 