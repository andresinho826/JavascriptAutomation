
/*
var a = 1;
var b = "castillo";

//                  tipo consola
console.log(a,b)
console.warn(b)
console.error(a)
console.info(b)

//          tipos primitivos
let num = 10;
let str = "texto";
let bol = true;
let und = undefined;
let nul = null;


//                  objetos

let obj = {
    nombre: "andres",
    edad: 15,
    casado: false
}

console.log(obj)


//                  funciones

function primeraFuncion(){
    var a = 20;
    console.log(a)
}
*/

// functiones

function obtenerAleatorio(){
    return Math.random();
}

//console.log( obtenerAleatorio() + 10)

function obtenerNOmbre(){
    return "andres"
}

//console.log(obtenerNOmbre() + " Castillo")

function boleano(){
    if (obtenerAleatorio() > 0.5) {
        return true;
    } else {
        return false;
        
    }
}

function esMayor05(){
    if (boleano()) {
       return " es Mayor a 0.5";
    } else {
        return " ES menor A 0.5";
    }
}

console.log(esMayor05())


// funciones objetos

function regresarAtributos(nombre, apellido){
    return {
        nombre: nombre,
        apellido: apellido
    }
}

let persona = regresarAtributos("Andres", "Castillo");

console.log(persona);

console.log(persona.nombre);

console.log(persona.apellido);






