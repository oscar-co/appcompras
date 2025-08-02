// events.js
import { addToCurrentList } from './storage.js';
import { renderLists, showToast } from './ui.js';

export function setupGlobalEvents() {
  const input = document.getElementById("productInput");
  const currentUl = document.getElementById("currentList");

  // Añadir producto con Enter
  input.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      event.preventDefault();
      const name = input.value.trim();
      if (!name) return;
      if (addToCurrentList(name)) {
        renderLists();
        showToast(`Añadido a la lista: ${name}`, "success");
      } else {
        showToast(`Ya está en la lista: ${name}`, "error");
      }
      input.value = "";
    }
  });

  // Drag & Drop para añadir desde productos frecuentes
  currentUl.addEventListener("dragenter", (e) => {
    e.preventDefault();
    currentUl.classList.add("dragover");
  });

  currentUl.addEventListener("dragover", (e) => {
    e.preventDefault();
  });

  currentUl.addEventListener("dragleave", (e) => {
    e.preventDefault();
    currentUl.classList.remove("dragover");
  });

  currentUl.addEventListener("drop", (e) => {
    e.preventDefault();
    const name = e.dataTransfer.getData("text/plain");
    currentUl.classList.remove("dragover");

    if (addToCurrentList(name)) {
      renderLists();
      showToast(`Añadido a la lista: ${name}`, "success");
    } else {
      showToast(`Ya está en la lista: ${name}`, "error");
    }
  });
}
