function invertirTexto(texto) {
    let invertido = "";

    // recorrer desde el último carácter hasta el primero
    for (let i = texto.length - 1; i >= 0; i--) {
        invertido += texto[i]; // acumulamos el carácter
    }

    return invertido;
}

// Ejemplo de uso:
console.log(invertirTexto("Hola"));
// Salida esperada: "aloH"
