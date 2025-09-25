function mostrarNombreCompleto() {  
    cadena = document.getElementById("NombreCliente").value; //Almacena el dato del box cadena
    cadena_2 = document.getElementById("ApellidoPaterno").value; //Almacena el dato del box cadena
    cadena_3 = document.getElementById("ApellidoMaterno").value; //Almacena el dato del box cadena
    nombreCompleto = cadena + " " + cadena_2 + " " + cadena_3; //Operacion
    document.getElementById("NombreCompleto").value = nombreCompleto; //Regresa el resultado en Nombre Completo
    document.getElementById("Posicion").value = nombreCompleto.charAt(3); //Obtiene la posicion del cracter
}
