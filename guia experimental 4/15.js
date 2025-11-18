function añadirTexto(texto, fragmento) {
    // concatenar al inicio
    let alInicio = fragmento + " " + texto;

    // concatenar al final
    let alFinal = texto + " " + fragmento;

    return "Al inicio: " + alInicio + "\nAl final: " + alFinal;
}

// Ejemplo de uso:
let texto = "Aprender programación";
let fragmento = "Hoy";

console.log(añadirTexto(texto, fragmento));
/*
Salida esperada:
Al inicio: Hoy Aprender programación
Al final: Aprender programación Hoy
*/