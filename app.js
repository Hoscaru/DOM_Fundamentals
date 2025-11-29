const buttonTarea = document.querySelector("button");
const inputTarea = document.querySelector("input");
const listaTareas = document.querySelector("ul");

function agregarTarea() {
    const tarea = inputTarea.value;
    const listaTarea = document.createElement("li");
    listaTarea.textContent = tarea;
    listaTareas.appendChild(listaTarea);
    inputTarea.value = "";
}

buttonTarea.addEventListener("click", agregarTarea);