function contarDigitos(texto) {
    let contador = 0;

    // recorrer cada carácter
    for (let i = 0; i < texto.length; i++) {
        let caracter = texto[i];

        // obtener el código ASCII del carácter
        let codigo = caracter.charCodeAt(0);

        // si está entre '0' (48) y '9' (57), es dígito
        if (codigo >= 48 && codigo <= 57) {
            contador++;
        }
    }

    return "Cantidad de dígitos: " + contador;
}

// Ejemplo de uso:
console.log(contarDigitos("Mi clave es 1234"));
// Salida esperada: "Cantidad de dígitos: 4"