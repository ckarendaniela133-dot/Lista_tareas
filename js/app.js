
// seleccionar los elementos del html
const entradaTarea = document.querySelector("#entrada-tarea");
const botonAgregar = document.querySelector("#agregar");
const listaTareas = document.querySelector("#lista-tareas");
const mensajeError = document.querySelector("#error");

const totalTareas = document.querySelector("#total");
const tareasCompletadas = document.querySelector("#completadas");
const tareasPendientes = document.querySelector("#pendientes");
const barraProgreso = document.querySelector("#barra-progreso");
const porcentaje = document.querySelector("#porcentaje");

const mensajeVacio = document.querySelector("#sin-tareas");

// actualizar contadores y progreso
function actualizarProgreso() {
    const tareas = listaTareas.querySelectorAll("li");

    const total = tareas.length;
    const completadas = listaTareas.querySelectorAll(".completada").length;
    const pendientes = total - completadas;

    const avance = total === 0 ? 0 : Math.round((completadas / total) * 100);

    totalTareas.textContent = total;
    tareasCompletadas.textContent = completadas;
    tareasPendientes.textContent = pendientes;

    barraProgreso.style.width = avance + "%";
    porcentaje.textContent = avance + " % completado";
    mensajeVacio.style.display = total === 0 ? "block" : "none";
}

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

    actualizarProgreso();
}

// evento del boton agregar
botonAgregar.addEventListener("click", agregarTarea);

entradaTarea.addEventListener("keydown", function(evento) {
    if (evento.key === "Enter") {
        agregarTarea();
    }
});

// eventos para completar y eliminar tareas
listaTareas.addEventListener("click", function(evento) {

    const boton = evento.target.closest("button");

if (!boton) {
    return;
}

const tarea = boton.closest("li");

    if (!tarea) {
        return;
    }

    if (boton.textContent === "Completar") {
        tarea.classList.add("completada");
        boton.textContent = "Desmarcar";

    } else if (boton.textContent === "Desmarcar") {
        tarea.classList.remove("completada");
        boton.textContent = "Completar";

    } else if (boton.textContent === "Eliminar") {
        tarea.remove();
    }

    actualizarProgreso();

});

actualizarProgreso();
