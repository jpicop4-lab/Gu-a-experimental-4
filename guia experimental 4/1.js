function contarPalabras(texto) {
    let contador = 0;       // número de palabras
    let dentroPalabra = false; // bandera para saber si estamos dentro de una palabra

    // recorrer cada carácter
    for (let i = 0; i < texto.length; i++) {
        let caracter = texto[i];

        // si el caracter NO es espacio ni salto de línea
        if (caracter !== " " && caracter !== "\n") {
            // si antes no estábamos dentro de palabra, ahora empieza una
            if (!dentroPalabra) {
                contador++;
                dentroPalabra = true;
            }
        } else {
            // si encontramos espacio o salto de línea, salimos de palabra
            dentroPalabra = false;
        }
    }

    return "Número de palabras: " + contador;
}

// Ejemplo de uso:
console.log(contarPalabras("Hola mundo desde Quito")); 
// Salida: "Número de palabras: 4"