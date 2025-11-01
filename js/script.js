document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("todo-form");
  const todoInput = document.getElementById("todo-input");
  const dateInput = document.getElementById("date-input");
  const todoList = document.getElementById("todo-list");
  const filterInput = document.getElementById("filter-input");
  const darkToggle = document.getElementById("dark-toggle");

// ===== DARK MODE HANDLING =====
if (localStorage.getItem("theme") === "dark") {
  document.documentElement.classList.add("dark");
}

darkToggle.addEventListener("click", () => {
  document.documentElement.classList.toggle("dark");
  const isDark = document.documentElement.classList.contains("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
});


  // ===== TODO LIST HANDLING =====
  const todos = JSON.parse(localStorage.getItem("todos")) || [];
  todos.forEach(addTodoToDOM);

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const todoText = todoInput.value.trim();
    const todoDate = dateInput.value;

    if (!todoText || !todoDate) {
      alert("please enter both task and date");
      return;
    }

    const todo = { text: todoText, date: todoDate, completed: false };
    todos.push(todo);
    localStorage.setItem("todos", JSON.stringify(todos));

    addTodoToDOM(todo);
    form.reset();
  });

  function addTodoToDOM(todo) {
    const li = document.createElement("li");
    li.className =
      "todo-item flex justify-between items-center bg-slate-50 dark:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded-xl p-4 hover:bg-blue-50 dark:hover:bg-slate-600 transition";

    const left = document.createElement("div");
    left.className = "flex items-center gap-3";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.completed;
    checkbox.className = "w-5 h-5 cursor-pointer accent-blue-500";
    checkbox.addEventListener("change", () => {
      todo.completed = checkbox.checked;
      textDiv.classList.toggle("completed", checkbox.checked);
      saveTodos();
    });

    const textDiv = document.createElement("div");
    textDiv.className = "flex flex-col";
    if (todo.completed) textDiv.classList.add("completed");
    textDiv.innerHTML = `
      <span class="font-semibold text-gray-800 dark:text-gray-100">${todo.text}</span>
      <span class="text-sm text-gray-500 dark:text-gray-400">${todo.date}</span>
    `;

    left.appendChild(checkbox);
    left.appendChild(textDiv);

    const delBtn = document.createElement("button");
    delBtn.textContent = "🗑️";
    delBtn.className =
      "delete-btn bg-red-500 hover:bg-red-600 text-white font-bold px-3 py-1 rounded-lg";
    delBtn.onclick = () => {
      li.classList.add("opacity-0", "scale-95");
      setTimeout(() => {
        li.remove();
        const index = todos.findIndex(
          (t) => t.text === todo.text && t.date === todo.date
        );
        todos.splice(index, 1);
        saveTodos();
      }, 200);
    };

    li.appendChild(left);
    li.appendChild(delBtn);
    todoList.appendChild(li);
  }

  // Filter tasks
  filterInput.addEventListener("input", (e) => {
    const searchText = e.target.value.toLowerCase();
    document.querySelectorAll(".todo-item").forEach((item) => {
      const text = item.textContent.toLowerCase();
      item.style.display = text.includes(searchText) ? "" : "none";
    });
  });

  function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
  }
});
