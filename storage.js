// storage.js

let currentList = [];
let frequentProducts = {};

export function loadData() {
  currentList = JSON.parse(localStorage.getItem("currentList")) || [];
  frequentProducts = JSON.parse(localStorage.getItem("frequentProducts")) || {};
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
