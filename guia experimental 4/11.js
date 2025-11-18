function buscarPalabra(texto, palabra) {
    let encontrada = false;
    let buffer = ""; // acumulador para construir cada palabra

    for (let i = 0; i < texto.length; i++) {
        let caracter = texto[i];

        // si no es espacio ni salto de línea, acumulamos
        if (caracter !== " " && caracter !== "\n") {
            buffer += caracter;
        } else {
            // fin de palabra → comparar
            if (buffer === palabra) {
                encontrada = true;
            }
            buffer = ""; // reiniciar acumulador
        }
    }

    // verificar la última palabra (porque puede no terminar en espacio o salto de línea)
    if (buffer === palabra) {
        encontrada = true;
    }

    if (encontrada) {
        return "La palabra '" + palabra + "' sí se encuentra en el texto.";
    } else {
        return "La palabra '" + palabra + "' no se encuentra en el texto.";
    }
}

// Ejemplo de uso:
let texto = "Me gusta programar en JavaScript";
let palabra = "programar";
console.log(buscarPalabra(texto, palabra));
// Salida esperada: "La palabra 'programar' sí se encuentra en el texto."