
// Load tasks from localStorage when page loads
window.onload = function () {
  loadTodos();
};

function addTodo() {
  const input = document.getElementById("todo-input");
  const taskText = input.value.trim();

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  const task = {
    text: taskText,
    completed: false,
  };

  const todos = getTodosFromStorage();
  todos.push(task);
  saveTodosToStorage(todos);

  renderTodos();
  input.value = "";
}

// Get tasks from localStorage
function getTodosFromStorage() {
  const data = localStorage.getItem("todos");
  return data ? JSON.parse(data) : [];
}

// Save tasks to localStorage
function saveTodosToStorage(todos) {
  localStorage.setItem("todos", JSON.stringify(todos));
}

// Load tasks on startup
function loadTodos() {
  renderTodos();
}

// Render all tasks
function renderTodos() {
  const todoList = document.getElementById("todo-list");
  todoList.innerHTML = "";

  const todos = getTodosFromStorage();

  todos.forEach((task, index) => {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = task.text;
    if (task.completed) {
      span.classList.add("completed");
      li.classList.add("completed");
    }

    const actions = document.createElement("div");
    actions.className = "todo-actions";

    // ✅ Complete button
    const completeBtn = document.createElement("button");
    completeBtn.textContent = "Complete";
    completeBtn.className = "complete-btn";
    completeBtn.onclick = () => {
      todos[index].completed = !todos[index].completed;
      saveTodosToStorage(todos);
      renderTodos();
    };

    // ✏️ Edit button
    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.className = "edit-btn";
    editBtn.onclick = () => {
      const newText = prompt("Edit your task:", task.text);
      if (newText !== null && newText.trim() !== "") {
        todos[index].text = newText.trim();
        saveTodosToStorage(todos);
        renderTodos();
      }
    };

    // ❌ Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";
    deleteBtn.onclick = () => {
      todos.splice(index, 1);
      saveTodosToStorage(todos);
      renderTodos();
    };

    actions.appendChild(completeBtn);
    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(span);
    li.appendChild(actions);
    todoList.appendChild(li);
  });
}

