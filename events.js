// events.js
import { getMatchProducts, addToCurrentList } from './storage.js';
import { renderLists, showToast } from './ui.js';

export function setupGlobalEvents({ onAddProduct } = {}) {
  const productInput = document.getElementById("productInput");
  const currentUl    = document.getElementById("currentList");
  const addBtn       = document.getElementById("addButton"); // ← ahora es opcional

  // Solo son obligatorios el input y la UL de destino
  if (!productInput || !currentUl) {
    console.warn("[events] Faltan elementos OBLIGATORIOS:", { productInput, currentUl });
    return;
  }
  if (!onAddProduct) {
    console.warn("[events] Falta callback onAddProduct (se omite Enter/click).");
  }

  // Asegura <datalist id="productSuggestions">
  let suggestionList = document.getElementById("productSuggestions");
  if (!suggestionList) {
    suggestionList = document.createElement("datalist");
    suggestionList.id = "productSuggestions";
    productInput.setAttribute("list", "productSuggestions");
    productInput.insertAdjacentElement("afterend", suggestionList);
  }

  // Enter para añadir
  productInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      onAddProduct && onAddProduct();
    }
  });

  // Autocomplete en tiempo real
  productInput.addEventListener("input", (e) => {
    const value = e.target.value.trim();
    const matches = value ? getMatchProducts(value) : [];
    suggestionList.innerHTML = "";
    matches.forEach(name => {
      const option = document.createElement("option");
      option.value = name;
      suggestionList.appendChild(option);
    });
  });

  // Click en botón (solo si existe)
  if (addBtn) {
    addBtn.addEventListener("click", () => onAddProduct && onAddProduct());
  } else {
    console.info("[events] No hay #addButton (ok, se omite listener de click).");
  }

  // Drag & Drop
  currentUl.addEventListener("dragenter", (e) => {
    e.preventDefault();
    currentUl.classList.add("dragover");
  });
  currentUl.addEventListener("dragover", (e) => e.preventDefault());
  currentUl.addEventListener("dragleave", (e) => {
    e.preventDefault();
    currentUl.classList.remove("dragover");
  });
  currentUl.addEventListener("drop", (e) => {
    e.preventDefault();
    currentUl.classList.remove("dragover");
    const name = e.dataTransfer.getData("text/plain");
    if (addToCurrentList(name)) {
      renderLists();
      showToast(`Añadido a la lista: ${name}`, "success");
    } else {
      showToast(`Ya está en la lista: ${name}`, "error");
    }
  });
}
