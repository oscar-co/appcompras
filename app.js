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

  // Ordenar por frecuencia descendente
  const sorted = Object.entries(frequentProducts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10); // top 10

  sorted.forEach(([name, count]) => {
    const li = document.createElement("li");
    li.textContent = `${name} (${count}x)`;
    frequentUl.appendChild(li);
  });
}

// Activar el "Enter" como disparador
document.getElementById("productInput").addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    event.preventDefault(); // Evita que recargue el formulario si algún día lo usas en un <form>
    addProduct();
  }
});

renderLists();
