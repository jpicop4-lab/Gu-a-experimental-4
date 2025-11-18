// 1. Contar palabras
function contarPalabras(texto) {
    let contador = 0;
    let dentroPalabra = false;

    for (let i = 0; i < texto.length; i++) {
        let caracter = texto[i];
        if (caracter !== " " && caracter !== "\n") {
            if (!dentroPalabra) {
                contador++;
                dentroPalabra = true;
            }
        } else {
            dentroPalabra = false;
        }
    }
    return contador;
}

// 2. Contar signos de puntuación
function contarSignosPuntuacion(texto) {
    let contador = 0;
    let signos = ['.', ',', ';', ':', '!', '?', '¿', '¡', '"'];

    for (let i = 0; i < texto.length; i++) {
        for (let j = 0; j < signos.length; j++) {
            if (texto[i] === signos[j]) {
                contador++;
            }
        }
    }
    return contador;
}

// 3. Contar vocales (incluyendo acentuadas)
function contarVocales(texto) {
    let contador = 0;
    let vocales = ['a','e','i','o','u','A','E','I','O','U',
                   'á','é','í','ó','ú','Á','É','Í','Ó','Ú'];

    for (let i = 0; i < texto.length; i++) {
        for (let j = 0; j < vocales.length; j++) {
            if (texto[i] === vocales[j]) {
                contador++;
            }
        }
    }
    return contador;
}

// 4. Contar consonantes
function contarConsonantes(texto) {
    let contador = 0;
    let vocales = ['a','e','i','o','u','A','E','I','O','U',
                   'á','é','í','ó','ú','Á','É','Í','Ó','Ú'];

    for (let i = 0; i < texto.length; i++) {
        let codigo = texto[i].charCodeAt(0);
        let esLetra = (codigo >= 65 && codigo <= 90) || (codigo >= 97 && codigo <= 122);
        if (esLetra) {
            let esVocal = false;
            for (let j = 0; j < vocales.length; j++) {
                if (texto[i] === vocales[j]) {
                    esVocal = true;
                }
            }
            if (!esVocal) contador++;
        }
    }
    return contador;
}

// 5. Contar dígitos
function contarDigitos(texto) {
    let contador = 0;
    for (let i = 0; i < texto.length; i++) {
        let codigo = texto[i].charCodeAt(0);
        if (codigo >= 48 && codigo <= 57) contador++;
    }
    return contador;
}

// 6. Palabras con mayúscula inicial
function contarPalabrasMayusculaInicial(texto) {
    let contador = 0;
    let nuevaPalabra = true;

    for (let i = 0; i < texto.length; i++) {
        if (nuevaPalabra) {
            let codigo = texto[i].charCodeAt(0);
            if (codigo >= 65 && codigo <= 90) contador++;
            nuevaPalabra = false;
        }
        if (texto[i] === " " || texto[i] === "\n") nuevaPalabra = true;
    }
    return contador;
}

// 7. Palabras con minúscula inicial
function contarPalabrasMinusculaInicial(texto) {
    let contador = 0;
    let nuevaPalabra = true;

    for (let i = 0; i < texto.length; i++) {
        if (nuevaPalabra) {
            let codigo = texto[i].charCodeAt(0);
            if (codigo >= 97 && codigo <= 122) contador++;
            nuevaPalabra = false;
        }
        if (texto[i] === " " || texto[i] === "\n") nuevaPalabra = true;
    }
    return contador;
}

// 8. Contar párrafos
function contarParrafos(texto) {
    let contador = 1;
    for (let i = 0; i < texto.length; i++) {
        if (texto[i] === "\n") contador++;
    }
    return contador;
}

// 9. Invertir texto completo
function invertirTexto(texto) {
    let invertido = "";
    for (let i = texto.length - 1; i >= 0; i--) {
        invertido += texto[i];
    }
    return invertido;
}

// 10. Contar todos los caracteres
function contarCaracteres(texto) {
    let contador = 0;
    for (let i = 0; i < texto.length; i++) {
        contador++;
    }
    return contador;
}

// -------------------------
// Ejemplo de uso general
// -------------------------
let texto = "Hola Mundo.\nTengo 2 perros y 1 gato.\nEllos son felices!";

console.log("Palabras:", contarPalabras(texto));
console.log("Signos de puntuación:", contarSignosPuntuacion(texto));
console.log("Vocales:", contarVocales(texto));
console.log("Consonantes:", contarConsonantes(texto));
console.log("Dígitos:", contarDigitos(texto));
console.log("Palabras con mayúscula inicial:", contarPalabrasMayusculaInicial(texto));
console.log("Palabras con minúscula inicial:", contarPalabrasMinusculaInicial(texto));
console.log("Párrafos:", contarParrafos(texto));
console.log("Texto invertido:", invertirTexto(texto));
console.log("Total de caracteres:", contarCaracteres(texto));