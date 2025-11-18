function contarPalabrasMayusculaInicial(texto) {
    let contador = 0;
    let nuevaPalabra = true;

    for (let i = 0; i < texto.length; i++) {
        let caracter = texto[i];

        if (nuevaPalabra) {
            let codigo = caracter.charCodeAt(0);
            if (codigo >= 65 && codigo <= 90) {
                contador++;
            }
            nuevaPalabra = false;
        }

        // si encontramos espacio o salto de línea, la siguiente letra será inicio de palabra
        if (caracter === " " || caracter === "\n") {
            nuevaPalabra = true;
        }
    }

    return "Palabras con mayúscula inicial: " + contador;
}

// Ejemplo de uso:
console.log(contarPalabrasMayusculaInicial("Hola mundo Bonito"));
// Salida esperada: "Palabras con mayúscula inicial: 2"