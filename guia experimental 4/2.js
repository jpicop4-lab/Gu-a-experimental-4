function contarSignosPuntuacion(texto) {
    let contador = 0;

    // lista de signos permitidos
    let signos = ['.', ',', ';', ':', '!', '?', '¿', '¡', '"'];

    // recorrer cada carácter
    for (let i = 0; i < texto.length; i++) {
        let caracter = texto[i];

        // verificar si el caracter está en la lista de signos
        for (let j = 0; j < signos.length; j++) {
            if (caracter === signos[j]) {
                contador++;
            }
        }
    }

    return "Signos de puntuación: " + contador;
}

// Ejemplo de uso:
console.log(contarSignosPuntuacion("Hola, ¿cómo estás?"));
// Salida: "Signos de puntuación: 3"