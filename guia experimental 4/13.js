function contarCaracteresPosicionesPares(texto) {
    let contador = 0;

    // recorrer cada carácter
    for (let i = 0; i < texto.length; i++) {
        // si el índice es par
        if (i % 2 === 0) {
            contador++;
        }
    }

    return "Caracteres en posiciones pares: " + contador;
}

// Ejemplo de uso:
console.log(contarCaracteresPosicionesPares("Hola"));
// Índices: H(0), o(1), l(2), a(3)
// Salida esperada: "Caracteres en posiciones pares: 2"