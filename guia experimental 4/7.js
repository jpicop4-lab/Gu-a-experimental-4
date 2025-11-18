function contarPalabrasMinusculaInicial(texto) {
    let contador = 0;
    let nuevaPalabra = true; // bandera para detectar inicio de palabra

    for (let i = 0; i < texto.length; i++) {
        let caracter = texto[i];

        if (nuevaPalabra) {
            let codigo = caracter.charCodeAt(0);
            // rango de minúsculas: 'a' (97) a 'z' (122)
            if (codigo >= 97 && codigo <= 122) {
                contador++;
            }
            nuevaPalabra = false;
        }

        // si encontramos espacio o salto de línea, la siguiente letra será inicio de palabra
        if (caracter === " " || caracter === "\n") {
            nuevaPalabra = true;
        }
    }

    return "Palabras con minúscula inicial: " + contador;
}

// Ejemplo de uso:
console.log(contarPalabrasMinusculaInicial("hola Mundo bonito"));
// Salida esperada: "Palabras con minúscula inicial: 2"