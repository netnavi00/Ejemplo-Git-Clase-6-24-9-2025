function convertidorMetrosAKilometros() {

    metros = parseInt(document.getElementById("cajaMetros").value); //Almacena el dato del box

    kilometros = metros / 1000; //Operacion

    document.getElementById("cajaKilometros").value = kilometros; //Regresa el resultado en Km

}

function calcularIMC() {

    peso = parseFloat(document.getElementById("cajaPeso").value); //Almacena el dato del box peso
    
    estatura = parseFloat(document.getElementById("cajaEstatura").value); //Almacena el dato del box estatura
    
    imc = peso / (estatura * estatura); //Operacion

    document.getElementById("cajaIMC").value = imc.toFixed(2); //Regresa el resultado en IMC
} 

function convertirCelsiusAFahrenheit() {

    celsius = parseFloat(document.getElementById("cajaCelsius").value); //Almacena el dato del box

    fahrenheit = (celsius * 9/5) + 32; //Operacion

    document.getElementById("cajaFahrenheit").value = fahrenheit.toFixed(2); //Regresa el resultado en Fahrenheit
}

function sumarNumeros() {

    numero1 = parseFloat(document.getElementById("cajaNumero1").value); //Almacena el dato del box numero 1
    numero2 = parseFloat(document.getElementById("cajaNumero2").value); //Almacena el dato del box numero 2

    suma = numero1 + numero2; //Operacion
    document.getElementById("cajaResultado").value = suma; //Regresa el resultado en Suma
}

function restarNumeros() {
    numero1 = parseFloat(document.getElementById("cajaNumero1").value); //Almacena el dato del box numero 1
    numero2 = parseFloat(document.getElementById("cajaNumero2").value); //Almacena el dato del box numero 2

    resta = numero1 - numero2; //Operacion
    document.getElementById("cajaResultado").value = resta; //Regresa el resultado en Resta
}

function multiplicarNumeros() {
    numero1 = parseFloat(document.getElementById("cajaNumero1").value); //Almacena el dato del box numero 1
    numero2 = parseFloat(document.getElementById("cajaNumero2").value); //Almacena el dato del box numero 2

    multiplicacion = numero1 * numero2; //Operacion
    document.getElementById("cajaResultado").value = multiplicacion; //Regresa el resultado en Multiplicacion
}

function dividirNumeros() {
    numero1 = parseFloat(document.getElementById("cajaNumero1").value); //Almacena el dato del box numero 1
    numero2 = parseFloat(document.getElementById("cajaNumero2").value); //Almacena el dato del box numero 2
    if (numero2 === 0) {
        alert("Error: No se puede dividir entre cero.");
        document.getElementById("cajaResultado").value = "Indefinido";
    } else {
        division = numero1 / numero2; //Operacion
        document.getElementById("cajaResultado").value = division.toFixed(2); //Regresa el resultado en Division
    }
}