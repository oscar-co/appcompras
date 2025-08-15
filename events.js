// events.js
import { addToCurrentList, getMatchProducts } from './storage.js';
import { renderLists, showToast } from './ui.js';
import { handleAddProduct } from './main.js';


export function setupGlobalEvents() {
  const productInput = document.getElementById("productInput");
  const currentUl = document.getElementById("currentList");
  const suggestionList = document.getElementById("productSuggestions");

  // Añadir producto con Enter
  productInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      event.preventDefault();
      handleAddProduct();
    }
  });

  productInput.addEventListener("input", (e) => {
    const value = e.target.value;
    const matches = getMatchProducts(value);

    suggestionList.innerHTML = "";

    matches.forEach(name => {
      const option = document.createElement("option");
      option.value = name;
      suggestionList.appendChild(option);
    });
  });

  // Detectar selección y añadir producto directamente
  // productInput.addEventListener("change", (e) => {
  //   const value = e.target.value.trim();

  //   // Comprobar si el valor seleccionado es una sugerencia
  //   const matches = getMatchProducts(value);
  //   if (matches.includes(value)) {
  //     handleAddProduct();
  //     productInput.value = ""; // limpiar input
  //   }
  // });

  document.getElementById("addButton").addEventListener("click", handleAddProduct);

  // Drag & Drop para añadir desde productos frecuentes
  currentUl.addEventListener("dragenter", (e) => {
    e.preventDefault();
    console.log("dragenter sobre currentList");
    currentUl.classList.add("dragover");
  });

  currentUl.addEventListener("dragover", (e) => {
    e.preventDefault();
  });

  currentUl.addEventListener("dragleave", (e) => {
    e.preventDefault();
    console.log("dragleave sobre currentList");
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
