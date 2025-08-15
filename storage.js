// storage.js

let currentList = [];
let frequentProducts = {};

export function loadData() {
  currentList = JSON.parse(localStorage.getItem("currentList")) || [];
  frequentProducts = JSON.parse(localStorage.getItem("frequentProducts")) || {};
}

function normalizeText(str) {
  return (str ?? "")
    .toString()
    .toLowerCase()
    .normalize("NFD")                  // separa caracteres base de acentos
    .replace(/\p{Diacritic}/gu, "");   // elimina los acentos
}

export function getMatchProducts(word) {
  const obj = JSON.parse(localStorage.getItem("frequentProducts") || "{}");
  const keys = Object.keys(obj);
  const query = normalizeText(word);

  return keys.filter(name => normalizeText(name).includes(query));
}

export function saveData() {
  localStorage.setItem("currentList", JSON.stringify(currentList));
  localStorage.setItem("frequentProducts", JSON.stringify(frequentProducts));
}

export function getCurrentList() {
  return currentList;
}

export function getFrequentProducts() {
  return frequentProducts;
}

export function addToCurrentList(name) {
  if (!currentList.includes(name)) {
    currentList.push(name);
    saveData();
    return true;
  }
  return false;
}

export function markAsBought(name) {
  if (frequentProducts[name]) {
    frequentProducts[name]++;
  } else {
    frequentProducts[name] = 1;
  }

  currentList = currentList.filter(item => item !== name);
  saveData();
}

export function removeElementFromActualList(name){

  currentList = currentList.filter(item => item !== name);
  saveData();
}

export function isInCurrentList(name) {
  return currentList.includes(name);
}
