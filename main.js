// main.js
import { loadData, addToCurrentList } from './storage.js';
import { renderLists, showToast } from './ui.js';
import { setupGlobalEvents } from './events.js';
import { initThemeToggle } from './theme.js';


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

document.addEventListener("DOMContentLoaded", () => {
  try { initThemeToggle(); } catch (e) { console.error("theme init", e); }
  try { loadData(); } catch (e) { console.error("loadData", e); }
  try { renderLists(); } catch (e) { console.error("renderLists", e); }
  try { setupGlobalEvents({ onAddProduct: handleAddProduct }); }
    catch (e) { console.error("setupGlobalEvents", e); }
});