//función calcular factorial 
function calcularFactorial(numero) {
    let resultado = 1;
      for (let i = 1; i <= numero; i++) {
        resultado *= i;
      }
    return resultado;
    }

//función solicitar número
function solicitarNumero() {
    let entrada;
    let numero;

// Bucle que repite hasta obtener un número válido
    while (true) {
    entrada = prompt("Ingresa un número para calcular su factorial:");

// Convertir entrada a número
    numero = Number(entrada); //number(entrada) convierte el formato de entrada a valor numerico

// Control para validar que sea un número entero positivo
    if (!isNaN(numero) && Number.isInteger(numero) && numero >= 0) {
    break; // Salir del bucle si es válido
        } else {
          console.log("Error: debes ingresar un número entero válido. Intenta de nuevo.");
        }
      }

// Calcular el factorial y mostrar el resultado
      const factorial = calcularFactorial(numero);
      console.log(`El factorial de ${numero} es: ${factorial}`);
      }

// Llamar a la función principal
    solicitarNumero();