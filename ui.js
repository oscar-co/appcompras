// ui.js

import { getCurrentList, getFrequentProducts, addToCurrentList, markAsBought, removeElementFromActualList, isInCurrentList, saveData } from './storage.js';

export function renderLists() {
  const currentUl = document.getElementById("currentList");
  const frequentUl = document.getElementById("frequentList");

  currentUl.innerHTML = "";
  frequentUl.innerHTML = "";

  const currentList = getCurrentList();
  const frequentProducts = getFrequentProducts();

  if (currentList.length === 0) {
    const emptyLi = document.createElement("li");
    emptyLi.textContent = "Arrastra aquí un producto habitual";
    emptyLi.style.fontStyle = "italic";
    emptyLi.style.opacity = "0.6";
    emptyLi.style.pointerEvents = "none";
    currentUl.appendChild(emptyLi);
  } else {
    currentList.forEach(name => {
      const li = document.createElement("li");
      const span = document.createElement("span");
      span.className = "product-name";
      span.textContent = name;

      const btnBought = document.createElement("button");
      btnBought.textContent = "✔";
      btnBought.classList.add("addingButton");
      btnBought.addEventListener("click", () => {
        markAsBought(name);
        renderLists();
      });
      const btnRemove = document.createElement("button");
      btnRemove.textContent = "x";
      btnRemove.classList.add("removingButton");
      btnRemove.addEventListener("click", () => {
        removeElementFromActualList(name);
        renderLists();
      });

      li.appendChild(span);
      li.appendChild(btnBought);
      li.appendChild(btnRemove)
      currentUl.appendChild(li);
    });
  }

  const sorted = Object.entries(frequentProducts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 30);

  sorted.forEach(([name, count]) => {
    const li = document.createElement("li");
    li.textContent = `${name} (${count}x)`;
    li.setAttribute("draggable", "true");
    li.classList.add("draggable");

    // Drag and Drop
    li.addEventListener("dragstart", (e) => {
      e.dataTransfer.setData("text/plain", name);
    });

    // Long press logic
    let pressTimer;
    const startLongPress = () => {
      li.classList.add("pressing");
      pressTimer = setTimeout(() => {
        li.classList.remove("pressing");
        if (addToCurrentList(name)) {
          renderLists();
          showToast(`Añadido a la lista: ${name}`, "success");
        } else {
          showToast(`Ya está en la lista: ${name}`, "error");
        }
      }, 1000);
    };

    const cancelLongPress = () => {
      clearTimeout(pressTimer);
      li.classList.remove("pressing");
    };

    li.addEventListener("mousedown", startLongPress);
    li.addEventListener("touchstart", startLongPress);
    li.addEventListener("mouseup", cancelLongPress);
    li.addEventListener("mouseleave", cancelLongPress);
    li.addEventListener("touchend", cancelLongPress);
    li.addEventListener("touchcancel", cancelLongPress);

    frequentUl.appendChild(li);
  });
}

export function showToast(message, type = "info") {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.className = "";
  toast.classList.add("show", type);
  setTimeout(() => {
    toast.classList.remove("show", type);
  }, 3000);
}
