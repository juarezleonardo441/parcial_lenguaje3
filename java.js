function validarNombre() {
    var nom = document.getElementById("nombre").value.trim();
    var err = document.getElementById("errNombre");
    
    if (nom.length < 3) {
        err.innerHTML = "El nombre debe tener al menos 3 caracteres";
        return false;
    }
    
    var filtro = /^[a-zA-Z\s]+$/;
    if (!filtro.test(nom)) {
        err.innerHTML = "Solo puede ingresar letras";
        return false;
    }
    
    err.innerHTML = ""; 
    return true;
}

function validarDNI() {
    var DNInum = document.getElementById("dni").value.trim();
    var err = document.getElementById("errDni");
    
    if (DNInum.length !== 8 || isNaN(DNInum)) {
        err.innerHTML = "El DNI debe tener 8 digitos";
        return false;
    }
    
    err.innerHTML = "";
    return true;
}

function validarFecha() {
    var Fecha = document.getElementById("fechaNac").value;
    var err = document.getElementById("errFecha");
    
    if (Fecha === "") {
        err.innerHTML = "Ingrese fecha de nacimiento";
        return false;
    }
    
    var hoy = new Date();
    var cumple = new Date(fNac);
    var edad = hoy.getFullYear() - cumple.getFullYear();
    var mes = hoy.getMonth() - cumple.getMonth();
    
    if (mes < 0 || (mes === 0 && hoy.getDate() < cumple.getDate())) {
        edad--;
    }
    
    if (edad < 18) {
        err.innerHTML = "Debes ser mayor de 18 años para inscribirte.";
        return false;
    }
    
    err.innerHTML = "";
    return true;
}

function validarTodo(event) {
    event.preventDefault(); 

    var nOk = validarNombre();
    var dOk = validarDNI();
    var fOk = validarFecha();
    
    var exito = document.getElementById("msgExito");
    
    if (nOk && dOk && fOk) {
        exito.innerHTML = "¡Inscripción realizada con éxito!";
        exito.className = "exito-visible";
    } else {
        exito.innerHTML = ""; 
        
    }
}

function hacerPreguntas() {
    var p1 = prompt("¿Cuál es tu nacionalidad?");
    if (p1 === null) p1 = "No respondió";
    
    var p2 = prompt("¿Cuál es tu nivel de conocimiento en programación? (Básico / Intermedio / Avanzado)");
    if (p2 === null) p2 = "No respondió";
    
    var p3 = prompt("¿Por qué elegiste esta carrera?");
    if (p3 === null) p3 = "No respondió";
    
    var divRes = document.getElementById("Preguntas");
    
    divRes.innerHTML = "<p><b>Pregunta 1 (Nacionalidad):</b> " + p1 + "</p>" +
                    "<p><b>Pregunta 2 (Nivel):</b> " + p2 + "</p>" +
                    "<p><b>Pregunta 3 (Motivo):</b> " + p3 + "</p>";
}