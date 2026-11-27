let inp = document.querySelector("#todo-input");
let form = document.querySelector("#todo-form");
let btn = document.querySelector(".add-btn");
let clearButton = document.querySelector(".clearAll");
let ul = document.querySelector("#todo-list");
let emptyMessage = document.querySelector("#empty-message");
let taskCountBox = document.querySelector("task-count");
let countTasks = 0;

let taskHolderArray = JSON.parse(localStorage.getItem("tasks")) || [];

// Create a new list item
function createList(task) {
  let li = document.createElement("li");
  li.className = "task-item flex items-center gap-3 p-4 rounded-xl";
  li.dataset.id = task.id;

  li.innerHTML = `
    <input type="checkbox" class="task-checkbox" ${task.completed ? "checked" : ""}>
    <span class="task-text flex-1 text-sm">
        ${task.text}
    </span>
    <button class="delete-btn" type="button">
        ✕
    </button>`;

  ul.appendChild(li);
}

// Save tasks to localStorage
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(taskHolderArray));
}

// Render all tasks
function renderTasks() {
  ul.innerHTML = "";
  taskHolderArray.forEach((element) => {
    createList(element);
  });
  taskCounter();
  emptyMessage?.classList.toggle("hidden", taskHolderArray.length !== 0);
}

//set number of tasks
function taskCounter() {
  if (taskHolderArray.length !== 0) {
    taskHolderArray.forEach((element) => {
      countTasks++;
    });
    taskCountBox.innerHTML = `${countTasks} Tasks`;
  } else {
    taskCountBox.innerHTML = `00 Tasks`;
  }
}


// Load previously saved tasks
renderTasks();

// Add a new task
form.addEventListener("submit", function (event) {
  event.preventDefault();
  let taskValue = inp.value.trim();
  if (taskValue === "") return;

  let task = {
    id: Date.now(),
    text: taskValue,
    completed: false,
  };

  taskHolderArray.push(task);

  saveTasks();
  renderTasks();
  taskCounter();
  form.reset();
});

// Update checkbox status
ul.addEventListener("change", (event) => {
  if (event.target.classList.contains("task-checkbox")) {
    let taskId = event.target.closest("li").dataset.id;
    let selectedTask = taskHolderArray.find((task) => {
      return task.id === Number(taskId);
    });
    if (selectedTask) {
      selectedTask.completed = event.target.checked;
      saveTasks();
    }
  }
});

// Delete an individual task
ul.addEventListener("click", (event) => {
  if (event.target.classList.contains("delete-btn")) {
    let taskId = event.target.closest("li").dataset.id;
    taskHolderArray = taskHolderArray.filter((task) => {
      return task.id !== Number(taskId);
    });
    saveTasks();
    renderTasks();
  }
});

// Clear all tasks
clearButton.addEventListener("click", () => {
  taskHolderArray = [];
  localStorage.removeItem("tasks");
  renderTasks();
});
