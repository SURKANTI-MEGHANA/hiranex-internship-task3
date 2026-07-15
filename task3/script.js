// ===============================
// To-Do List Application
// ===============================

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const filterButtons = document.querySelectorAll(".filter");
const clearCompletedBtn = document.getElementById("clearCompleted");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

// ===============================
// Save Tasks
// ===============================

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// ===============================
// Display Tasks
// ===============================

function displayTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(task => {

        if (currentFilter === "active") {
            return !task.completed;
        }

        if (currentFilter === "completed") {
            return task.completed;
        }

        return true;

    });

    filteredTasks.forEach(task => {

        const li = document.createElement("li");

        li.className = "task";

        if (task.completed) {
            li.classList.add("completed");
        }

        li.innerHTML = `

            <span>${task.text}</span>

            <div class="actions">

                <button class="complete">
                    ${task.completed ? "Undo" : "Done"}
                </button>

                <button class="edit">
                    Edit
                </button>

                <button class="delete">
                    Delete
                </button>

            </div>

        `;

        // Complete

        li.querySelector(".complete").addEventListener("click", () => {

            task.completed = !task.completed;

            saveTasks();

            displayTasks();

        });

        // Edit

        li.querySelector(".edit").addEventListener("click", () => {

            const newText = prompt("Edit Task", task.text);

            if (newText && newText.trim() !== "") {

                task.text = newText.trim();

                saveTasks();

                displayTasks();

            }

        });

        // Delete

        li.querySelector(".delete").addEventListener("click", () => {

            tasks = tasks.filter(t => t !== task);

            saveTasks();

            displayTasks();

        });

        taskList.appendChild(li);

    });

    taskCount.textContent = tasks.length;

}

// ===============================
// Add Task
// ===============================

addBtn.addEventListener("click", () => {

    const text = taskInput.value.trim();

    if (text === "") {

        alert("Please enter a task.");

        return;

    }

    tasks.push({

        text: text,

        completed: false

    });

    taskInput.value = "";

    saveTasks();

    displayTasks();

});

// ===============================
// Add with Enter Key
// ===============================

taskInput.addEventListener("keypress", function (e) {

    if (e.key === "Enter") {

        addBtn.click();

    }

});

// ===============================
// Filters
// ===============================

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {

            btn.classList.remove("active");

        });

        button.classList.add("active");

        currentFilter = button.dataset.filter;

        displayTasks();

    });

});

// ===============================
// Clear Completed
// ===============================

clearCompletedBtn.addEventListener("click", () => {

    tasks = tasks.filter(task => !task.completed);

    saveTasks();

    displayTasks();

});

// ===============================
// Initial Load
// ===============================

displayTasks();