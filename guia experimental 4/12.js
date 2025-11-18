function contarCaracter(texto, caracterBuscado) {
    let contador = 0;

    // recorrer cada carácter del texto
    for (let i = 0; i < texto.length; i++) {
        let caracter = texto[i];

        // si coincide con el buscado, sumamos
        if (caracter === caracterBuscado) {
            contador++;
        }
    }

    return "El carácter '" + caracterBuscado + "' aparece " + contador + " veces.";
}

// Ejemplo de uso:
let texto = "Hola mundo";
let caracter = "o";
console.log(contarCaracter(texto, caracter));
// Salida esperada: "El carácter 'o' aparece 2 veces."