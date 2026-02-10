const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");

let currentFilter = "all";
let todos = JSON.parse(localStorage.getItem("todos")) || [];

/* INIT */
renderTodos();
initFilters();

/* ADD TODO */
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const text = input.value.trim();
  if (!text) return;

  todos.push({
    id: Date.now(),
    text,
    completed: false,
  });

  saveAndRender();
  input.value = "";
});

/* FILTERS */
function initFilters() {
  document.querySelectorAll(".filters button").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentFilter = btn.dataset.filter;
      updateActiveFilter(btn);
      renderTodos();
    });
  });
}

function updateActiveFilter(activeBtn) {
  document
    .querySelectorAll(".filters button")
    .forEach((btn) => btn.classList.remove("active"));
  activeBtn.classList.add("active");
}

/* RENDER */
function renderTodos() {
  list.innerHTML = "";

  let filteredTodos = todos;

  if (currentFilter === "active") {
    filteredTodos = todos.filter((t) => !t.completed);
  }

  if (currentFilter === "completed") {
    filteredTodos = todos.filter((t) => t.completed);
  }

  filteredTodos.forEach((todo) => {
    const li = document.createElement("li");
    li.className = `todo-item ${todo.completed ? "completed" : ""}`;

    /* CHECKBOX */
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "todo-checkbox";
    checkbox.checked = todo.completed;

    checkbox.addEventListener("change", () => {
      todo.completed = checkbox.checked;
      saveAndRender();
    });

    /* TEXT */
    const span = document.createElement("span");
    span.className = "todo-text";
    span.textContent = todo.text;

    /* EDIT BUTTON */
    const editBtn = document.createElement("button");
    editBtn.className = "edit-btn";
    editBtn.textContent = "✏️";

    editBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      enableEdit(span, todo);
    });

    /* DELETE BUTTON */
    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "✖";

    deleteBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      todos = todos.filter((t) => t.id !== todo.id);
      saveAndRender();
    });

    li.append(checkbox, span, editBtn, deleteBtn);
    list.appendChild(li);
  });
}

/* EDIT MODE */
function enableEdit(span, todo) {
  const inputEdit = document.createElement("input");
  inputEdit.type = "text";
  inputEdit.value = todo.text;
  inputEdit.className = "todo-text";
  inputEdit.focus();

  inputEdit.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const newText = inputEdit.value.trim();
      if (newText) {
        todo.text = newText;
        saveAndRender();
      }
    }

    if (e.key === "Escape") {
      renderTodos();
    }
  });

  inputEdit.addEventListener("blur", () => {
    renderTodos();
  });

  span.replaceWith(inputEdit);
}

/* STORAGE */
function saveAndRender() {
  localStorage.setItem("todos", JSON.stringify(todos));
  renderTodos();
}
