// main.js
import { loadData, saveData, getCurrentList, getFrequentProducts, addToCurrentList, markAsBought } from './storage.js';
import { renderLists, showToast } from './ui.js';
import { setupGlobalEvents } from './events.js';

// Initial load
document.addEventListener("DOMContentLoaded", () => {
  loadData();
  renderLists();
  setupGlobalEvents();
});

export function handleAddProduct() {
  const input = document.getElementById("productInput");
  const name = input.value.trim();

  if (!name) return;

  const added = addToCurrentList(name);

  if (added) {
    renderLists();
    showToast(`Producto añadido: ${name}`, "success");
  } else {
    showToast(`Ya está en la lista: ${name}`, "error");
  }

  input.value = "";
}