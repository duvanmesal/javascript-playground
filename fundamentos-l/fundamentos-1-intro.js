/**
 *  fundamentos-1-intro.js
 *  Explicacion sencilla sobre que es javascrit y Node.js.
 *  Ejecuta: node fundamentos-1-intro.js
 */

// ¿Que es javasctip?
console.log(" === ¿Que es Javascript? ===\n");

// Javascript es un lenguaje que nos permite decirle al computador que hacer.
// Por ejemplo. podemos guardar informacion, hacer calculos o mostrar mensajes.
const nombre = "Lynn";
console.log("Hola, " + nombre + "! Bienvenido a Javascript.\n");

// Podemos hacer cuentas facilmente.
const a = 5;
const b = 8;

console.log("La suma de ", a, " y ", b, "es: ", a + b, "\n");
/*
console.log("La resta de ", a, " y ", b, "es: ", a - b, "\n");
console.log("La multiplicacion de ", a, " y ", b, "es: ", a * b, "\n");
console.log("La division de ", a, " y ", b, "es: ", a / b + "\n");
*/

// podemos crear decisiones:
if (a > b) {
    console.log("Usted esta muy gorda.\n")
    console.log("Le recommiendo que haga dieta, gorda hp.\n")
} else {
    console.log("Parece una mariapalito.\n")
    console.log("uy no mama, mamate un ñame.\n")
}

// repetir cosas con bucles:
for (let i = 1; i <= a; i++){
    console.log("Este es el numero:", i);
}