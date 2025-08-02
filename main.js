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