function convertidorMetrosAKilometros() {

    metros = parseInt(document.getElementById("cajaMetros").value); //Almacena el dato del box

    kilometros = metros / 1000; //Operacion

    document.getElementById("cajaKilometros").value = kilometros; //Regresa el resultado en Km

}