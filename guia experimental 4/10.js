function contarCaracteres(texto) {
    let contador = 0;

    // recorrer cada carácter
    for (let i = 0; i < texto.length; i++) {
        contador++; // cada carácter cuenta
    }

    return "Total de caracteres: " + contador;
}

// Ejemplo de uso:
console.log(contarCaracteres("Hola 123!"));
// Salida esperada: "Total de caracteres: 9"