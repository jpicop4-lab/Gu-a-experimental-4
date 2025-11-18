function contarCaracteresPosicionesImpares(texto) {
    let contador = 0;

    // recorrer cada carácter
    for (let i = 0; i < texto.length; i++) {
        // si el índice es impar
        if (i % 2 !== 0) {
            contador++;
        }
    }

    return "Caracteres en posiciones impares: " + contador;
}

// Ejemplo de uso:
console.log(contarCaracteresPosicionesImpares("Hola"));
// Índices: H(0), o(1), l(2), a(3)
// Salida esperada: "Caracteres en posiciones impares: 2"
