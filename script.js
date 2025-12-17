function saludar(){ /*Esto es una función, se le pueden colocar parametros dentro de los parentesis*/
    let nombre = document.getElementById("nombre").value;
    let mensaje = "¡Hola, " + nombre + " Bienvenido/a al ejercicio de HTML, CSS y JavaScript!";
    document.getElementById("mensaje").innerText = mensaje;
}


