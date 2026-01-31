let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
renderTasks();

function addTask() {
  let input = document.getElementById("taskInput");

  if (input.value === "") {
    alert("Please enter a task");
    return;
  }

  let task = {
    text: input.value,
    completed: false,
    time: new Date().toLocaleString()
  };

  tasks.push(task);
  saveTasks();
  renderTasks();
  input.value = "";
}

function renderTasks(filter = "all") {
  let list = document.getElementById("taskList");
  list.innerHTML = "";

  let filteredTasks = tasks.filter(task => {
    if (filter === "completed") return task.completed;
    if (filter === "pending") return !task.completed;
    return true;
  });

  filteredTasks.forEach((task, index) => {
    let li = document.createElement("li");

    li.innerHTML = `
      <div class="task-top">
        <span onclick="toggleTask(${index})" class="${task.completed ? "completed" : ""}">
          ${task.text}
        </span>
        <span class="delete" onclick="deleteTask(${index})">❌</span>
      </div>
      <div class="time">${task.time}</div>
    `;

    list.appendChild(li);
  });

  document.getElementById("counter").innerText =
    `Total: ${tasks.length} | Completed: ${tasks.filter(t => t.completed).length}`;
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

function clearAll() {
  if (confirm("Clear all tasks?")) {
    tasks = [];
    saveTasks();
    renderTasks();
  }
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

/* Filters */
function showAll() {
  renderTasks("all");
}
function showCompleted() {
  renderTasks("completed");
}
function showPending() {
  renderTasks("pending");
}