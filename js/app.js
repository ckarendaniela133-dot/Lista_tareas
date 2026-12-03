
// seleccionar los elementos del html
const entradaTarea = document.querySelector("#entrada-tarea");
const botonAgregar = document.querySelector("#agregar");
const listaTareas = document.querySelector("#lista-tareas");
const mensajeError = document.querySelector("#error");

// funcion para agregar una tarea
function agregarTarea() {
    const texto = entradaTarea.value.trim();

    // validar que la tarea no este vacia
    if (texto === "") {
        mensajeError.textContent = "Por favor, escribe una tarea.";
        return;
    }

    // crear los elementos de la tarea
    const tarea = document.createElement("li");
    const textoTarea = document.createElement("span");
    const botones = document.createElement("div");
    const botonCompletar = document.createElement("button");
    const botonEliminar = document.createElement("button");

    // agregar el texto
    textoTarea.textContent = texto;
    textoTarea.classList.add("texto-tarea");

    // configurar los botones
    botonCompletar.textContent = "Completar";
    botonEliminar.textContent = "Eliminar";

    botones.classList.add("botones");
    botonEliminar.classList.add("btn-eliminar");

    // organizar los elementos
    botones.append(botonCompletar, botonEliminar);
    tarea.append(textoTarea, botones);
    listaTareas.append(tarea);

    // limpiar el campo y el mensaje
    entradaTarea.value = "";
    mensajeError.textContent = "";
}

// evento del boton agregar
botonAgregar.addEventListener("click", agregarTarea);
