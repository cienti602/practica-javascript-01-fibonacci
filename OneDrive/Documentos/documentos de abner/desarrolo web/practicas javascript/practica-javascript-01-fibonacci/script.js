// Solicitar la cantidad de números
let n = parseInt(prompt("Ingrese la cantidad de números de la serie de Fibonacci:"));

// Variables iniciales
let a = 0;
let b = 1;

// Variable para guardar el resultado
let resultado = "";

// Generar la serie
for (let i = 0; i < n; i++) {

    resultado += a + " ";

    let siguiente = a + b;

    a = b;

    b = siguiente;
}

// Mostrar el resultado
alert("Los primeros " + n + " números de Fibonacci son:\n\n" + resultado);