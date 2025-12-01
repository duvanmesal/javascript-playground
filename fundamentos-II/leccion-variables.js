/**
 *  leccion-variables.js
 *  Repaso completo: var, let, const, scope, redeclaración y hoisting.
 *  Ejecuta: node leccion-variables.js
 */

console.log("=== 1. var, let y const ===\n");

// var → se puede redeclarar y reasignar
var ciudad = "Cartagena";
var ciudad = "Bogotá"; // ✔ redeclaración permitida
console.log("var ciudad:", ciudad);

// let → se puede reasignar, NO redeclarar en el mismo bloque
let nombre = "Ana";
nombre = "Luisa"; // ✔ reasignación
console.log("let nombre:", nombre);

console.log("\nIntentando redeclarar let en el MISMO bloque:");
try {
  let nombre = "Pedro"; // ❌ redeclaración (solo falla si está en un archivo .js)
} catch (e) {
  console.log("❌ Error:", e.message);
}

// const → NO se puede reasignar ni redeclarar
const pais = "Colombia";
console.log("const pais:", pais);

console.log("\nIntentando cambiar const:");
try {
  pais = "Perú"; // ❌ error
} catch (e) {
  console.log("❌ Error:", e.message);
}

// ---------------------------------------------------------
console.log("\n=== 2. const con objetos y arrays ===");

const persona = { nombre: "Ana", edad: 20 };
persona.edad = 21; // ✔ cambiar propiedad sí se puede
console.log("persona después de modificar:", persona);

console.log("\nIntentando reasignar un objeto entero:");
try {
  persona = {}; // ❌ NO permitido
} catch (e) {
  console.log("❌ Error:", e.message);
}

// ---------------------------------------------------------
console.log("\n=== 3. Scope (ámbito) ===");

// GLOBAL scope
let globalVar = "Soy global";

function ejemplo() {
  // FUNCIÓN scope
  let interna = "Solo existo dentro de la función";
  console.log("Dentro de la función:", interna);
}

ejemplo();

console.log("\nIntentando usar variable interna fuera de la función:");
try {
  console.log(interna); // ❌ error
} catch (e) {
  console.log("❌ Error:", e.message);
}

// BLOQUE scope
if (true) {
  let x = 10;
  const y = 20;
  console.log("Dentro del bloque:", x, y);
}

console.log("\nIntentando usar variables de bloque fuera:");
try {
  console.log(x, y); // ❌ error
} catch (e) {
  console.log("❌ Error:", e.message);
}

// var IGNORA el bloque
if (true) {
  var z = "var sale del bloque";
}
console.log("var que salió del bloque:", z); // ✔ funciona

// ---------------------------------------------------------
console.log("\n=== 4. Redeclaración permitida (nuevo bloque) ===");

let fruta = "Mango";

{
  let fruta = "Piña"; // ✔ permitida: otro scope
  console.log("Dentro del bloque:", fruta);
}

console.log("Fuera del bloque:", fruta);

// ---------------------------------------------------------
console.log("\n=== 6. Resumen ===");
console.log(`
• var → se puede redeclarar y reasignar (mala práctica).
• let → se reasigna, NO se redeclara en el mismo bloque.
• const → NO se reasigna ni redeclara.
• Objetos/arrays en const pueden mutar, no reasignarse.
• let & const → tienen scope de bloque.
• var → ignora bloques, solo respeta funciones.
`);

console.log("=== FIN ===");
