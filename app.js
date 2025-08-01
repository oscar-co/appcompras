let currentList = JSON.parse(localStorage.getItem("currentList")) || [];
let frequentProducts = JSON.parse(localStorage.getItem("frequentProducts")) || {};

function saveData() {
  localStorage.setItem("currentList", JSON.stringify(currentList));
  localStorage.setItem("frequentProducts", JSON.stringify(frequentProducts));
}

function addProduct() {
  const input = document.getElementById("productInput");
  const name = input.value.trim();

  if (!name) return;

  if (!currentList.includes(name)) {
    currentList.push(name);
    renderLists();
    saveData();
  }

  input.value = "";
}

function markAsBought(name) {
  // Aumentar frecuencia
  if (frequentProducts[name]) {
    frequentProducts[name]++;
  } else {
    frequentProducts[name] = 1;
  }

  // Eliminar de la lista actual
  currentList = currentList.filter(item => item !== name);

  renderLists();
  saveData();
}

function renderLists() {
  const currentUl = document.getElementById("currentList");
  const frequentUl = document.getElementById("frequentList");

  currentUl.innerHTML = "";
  frequentUl.innerHTML = "";

  if (currentList.length === 0) {
    const emptyLi = document.createElement("li");
    emptyLi.textContent = "Arrastra aquí un producto habitual";
    emptyLi.style.fontStyle = "italic";
    emptyLi.style.opacity = "0.6";
    emptyLi.style.pointerEvents = "none"; // no bloquea eventos drop
    currentUl.appendChild(emptyLi);
  } else {
    currentList.forEach(name => {
      const li = document.createElement("li");
      const span = document.createElement("span");
      span.className = "product-name";
      span.textContent = name;

      const btn = document.createElement("button");
      btn.textContent = "✔";
      btn.addEventListener("click", () => markAsBought(name));

      li.appendChild(span);
      li.appendChild(btn);
      currentUl.appendChild(li);
    });
  }

  // Ordenar por frecuencia descendente
  const sorted = Object.entries(frequentProducts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 30); // top 30

  sorted.forEach(([name, count]) => {
    const li = document.createElement("li");
    li.textContent = `${name} (${count}x)`;
    li.setAttribute("draggable", "true");
    li.classList.add("draggable");

    li.classList.add("draggable");
li.setAttribute("draggable", "true");

// Drag para desktop
li.addEventListener("dragstart", (e) => {
  e.dataTransfer.setData("text/plain", name);
});

// Long press para móviles
let pressTimer;

const startLongPress = () => {
  li.classList.add("pressing");
  pressTimer = setTimeout(() => {
  li.classList.remove("pressing");
  if (!currentList.includes(name)) {
    currentList.push(name);
    saveData();
    renderLists();
    showToast(`Añadido a la lista: ${name}`, "success");
  } else {
    showToast(`Ya está en la lista: ${name}`, "error");
  }
}, 800);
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

function showToast(message, type = "info") {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.className = ""; // reset
  toast.classList.add("show", type);
  setTimeout(() => {
    toast.classList.remove("show", type);
  }, 3000);
}

// Activar el "Enter" como disparador
document.getElementById("productInput").addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    event.preventDefault(); // Evita que recargue el formulario si algún día lo usas en un <form>
    addProduct();
  }
});

renderLists();


const currentUl = document.getElementById("currentList");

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

  if (!currentList.includes(name)) {
    currentList.push(name);
    saveData();
    renderLists();
  }
});

