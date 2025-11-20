// <-- INICIO -->

// Inicia el ciclo for
for (let i = 1; i <= 1000; i++) {
    // Se hace la primera condición de 3 y 5 al mismo tiempo
    if (i % 3 === 0 && i % 5 === 0){
        console.log("FizzBuzz")
    // Se hace la 2da condición pero ahora solo el 3
    } else if (i % 3 === 0) {
        console.log("Fizz")
    // Se hace la 3ra condición pero ahora solo el 5
    } else if (i % 5 === 0 ){
        console.log("Buzz")
    //Si no se cumple las anteriores, solo se imprime i
    } else {
        console.log(i)
    }
}

// <-- FIN -->
// || By: Jonathan Caixba ||
