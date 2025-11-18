function contarConsonantes(texto) {
    let contador = 0;

    // lista de vocales incluyendo acentuadas
    let vocales = [
        'a', 'e', 'i', 'o', 'u',
        'A', 'E', 'I', 'O', 'U',
        'á', 'é', 'í', 'ó', 'ú',
        'Á', 'É', 'Í', 'Ó', 'Ú'
    ];

    // recorrer cada carácter
    for (let i = 0; i < texto.length; i++) {
        let caracter = texto[i];

        // verificar si es letra alfabética (A-Z o a-z)
        let codigo = caracter.charCodeAt(0);
        let esLetra = (codigo >= 65 && codigo <= 90) || (codigo >= 97 && codigo <= 122);

        // si es letra y no es vocal, es consonante
        if (esLetra) {
            let esVocal = false;

            // comparar con cada vocal
            for (let j = 0; j < vocales.length; j++) {
                if (caracter === vocales[j]) {
                    esVocal = true;
                }
            }

            if (!esVocal) {
                contador++;
            }
        }
    }

    return "Cantidad de consonantes: " + contador;
}

// Ejemplo de uso:
console.log(contarConsonantes("Hola"));
// Salida esperada: "Cantidad de consonantes: 2"