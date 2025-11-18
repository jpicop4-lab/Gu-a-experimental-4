function contarParrafos(texto) {
    let contador = 1; // al menos hay un párrafo

    for (let i = 0; i < texto.length; i++) {
        let caracter = texto[i];

        // si encontramos un salto de línea, sumamos un párrafo
        if (caracter === "\n") {
            contador++;
        }
    }

    return "Número de párrafos: " + contador;
}

// Ejemplo de uso:
let texto = "Hola mundo\nEsto es un segundo párrafo";
console.log(contarParrafos(texto));
// Salida esperada: "Número de párrafos: 2"