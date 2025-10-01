// Load tasks from localStorage
let historyData = JSON.parse(localStorage.getItem('TodoHistory')) || [];

// DOM elements
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const historyDiv = document.getElementById("history");
const clearAllBtn = document.getElementById("clearAllBtn");

// Render tasks on load
renderTasks();

// Add task on button click
addBtn.addEventListener("click", addTask);

// Add task on Enter key
taskInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") addTask();
});

// Clear all tasks
clearAllBtn.addEventListener("click", clearAll);

// Add Task
function addTask() {
    const taskText = taskInput.value.trim();
    if (!taskText) return alert("Please enter a task!");
    historyData.push({ task: taskText, completed: false });
    saveAndRender();
    taskInput.value = "";
}

// Render tasks & history
function renderTasks() {
    taskList.innerHTML = "";
    historyDiv.innerHTML = "<strong>History:</strong>";

    historyData.forEach((item, index) => {
        // Task list
        const li = document.createElement("li");
        if (item.completed) li.classList.add("completed");

        li.innerHTML = `
            <span onclick="toggleComplete(${index})">${item.task}</span>
            <div>
                <button class="edit" onclick="editTask(${index})">Edit</button>
                <button class="delete" onclick="deleteTask(${index})">Delete</button>
            </div>
        `;
        taskList.appendChild(li);

        // History
        const div = document.createElement("div");
        const p = document.createElement("span");
        p.textContent = item.task;
        const delBtn = document.createElement("button");
        delBtn.textContent = "Delete";
        delBtn.className = "Dlt";
        delBtn.onclick = () => deleteSingle(index);
        div.appendChild(p);
        div.appendChild(delBtn);
        historyDiv.appendChild(div);
    });

    // Show counts
    const completedCount = historyData.filter(t => t.completed).length;
    const totalCount = historyData.length;
    if (totalCount > 0) {
        historyDiv.innerHTML += `<p><em>${completedCount}/${totalCount} tasks completed</em></p>`;
    }
}

// Helper functions
function saveAndRender() {
    localStorage.setItem('TodoHistory', JSON.stringify(historyData));
    renderTasks();
}

function deleteTask(index) { historyData.splice(index,1); saveAndRender(); }
function editTask(index) {
    const newTask = prompt("Edit your task:", historyData[index].task);
    if (newTask !== null && newTask.trim() !== "") {
        historyData[index].task = newTask.trim();
        saveAndRender();
    }
}
function toggleComplete(index) {
    historyData[index].completed = !historyData[index].completed;
    saveAndRender();
}
function deleteSingle(index) { deleteTask(index); }
function clearAll() {
    if (confirm("Are you sure you want to delete all tasks?")) {
        historyData = [];
        localStorage.removeItem("TodoHistory");
        renderTasks();
    }
}
