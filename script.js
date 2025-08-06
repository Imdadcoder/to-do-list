// DOM Elements
const taskInput = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");
const toggleModeBtn = document.getElementById("toggle-mode");

// Load tasks from localStorage
window.onload = () => {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach(task => addTaskToDOM(task));
};

// Add Task
addBtn.addEventListener("click", () => {
  const taskText = taskInput.value.trim();
  if (taskText === "") return;
  addTaskToDOM(taskText);
  saveTask(taskText);
  taskInput.value = "";
});

// Add task to DOM
function addTaskToDOM(taskText) {
  const li = document.createElement("li");
  li.innerHTML = `
    <span contenteditable="true">${taskText}</span>
    <button onclick="deleteTask(this)">❌</button>
  `;
  taskList.appendChild(li);
}

// Save task to localStorage
function saveTask(taskText) {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(taskText);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Delete Task
function deleteTask(btn) {
  const li = btn.parentElement;
  const text = li.querySelector("span").innerText;
  li.remove();
  removeTaskFromStorage(text);
}

// Remove task from localStorage
function removeTaskFromStorage(taskText) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks = tasks.filter(task => task !== taskText);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Toggle Dark Mode
toggleModeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

span.addEventListener('click', () => {
  span.classList.toggle("completed");
});
