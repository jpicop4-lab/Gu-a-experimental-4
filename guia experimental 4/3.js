function contarVocales(texto) {
    let contador = 0;

    // lista de vocales incluyendo acentuadas
    let vocales = [
        'a', 'e', 'i', 'o', 'u',
        'A', 'E', 'I', 'O', 'U',
        'á', 'é', 'í', 'ó', 'ú',
        'Á', 'É', 'Í', 'Ó', 'Ú'
    ];

    // recorrer cada carácter del texto
    for (let i = 0; i < texto.length; i++) {
        let caracter = texto[i];

        // comparar con cada vocal
        for (let j = 0; j < vocales.length; j++) {
            if (caracter === vocales[j]) {
                contador++;
            }
        }
    }

    return "Cantidad de vocales: " + contador;
}

// Ejemplo de uso:
console.log(contarVocales("Educación"));
// Salida esperada: "Cantidad de vocales: 5"