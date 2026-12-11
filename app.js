
// Load saved tasks
let tasks = load();

const list = document.getElementById("list");
const form = document.getElementById("form");
const input = document.getElementById("text");
const count = document.getElementById("count");
const filters = document.getElementById("filters");
const clearButton = document.getElementById("clear");

let currentFilter = "all";

// Load tasks from LocalStorage
function load() {
    try {
        return JSON.parse(localStorage.getItem("tasks")) || [];
    } catch (error) {
        return [];
    }
}

// Save tasks
function save() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Display tasks
function render() {
    list.innerHTML = "";

    let visibleTasks = tasks.filter(function(task) {
        if (currentFilter === "active") return !task.done;
        if (currentFilter === "done") return task.done;
        return true;
    });

    visibleTasks.forEach(function(task) {
        const li = document.createElement("li");

        li.dataset.id = task.id;
        li.className = task.done ? "done" : "";

        const label = document.createElement("span");
        label.className = "task-text";
        label.textContent = task.text;

        const toggle = document.createElement("button");
        toggle.textContent = task.done ? "Undo" : "Done";
        toggle.className = "toggle";
        toggle.dataset.action = "toggle";

        const del = document.createElement("button");
        del.textContent = "Delete";
        del.className = "delete";
        del.dataset.action = "delete";

        li.append(label, toggle, del);
        list.append(li);
    });

    // Remaining tasks counter
    const remaining = tasks.filter(function(task) {
        return !task.done;
    }).length;

    count.textContent = remaining + " left";
}

// Add a new task
form.addEventListener("submit", function(e) {
    e.preventDefault();

    const text = input.value.trim();

    if (!text) return;

    tasks.push({
        id: Date.now(),
        text: text,
        done: false
    });

    input.value = "";

    save();
    render();
});

// Complete or delete tasks
list.addEventListener("click", function(e) {
    const action = e.target.dataset.action;

    if (!action) return;

    const li = e.target.closest("li");
    if (!li) return;

    const id = Number(li.dataset.id);

    if (action === "delete") {
        tasks = tasks.filter(function(task) {
            return task.id !== id;
        });
    }

    if (action === "toggle") {
        tasks.forEach(function(task) {
            if (task.id === id) {
                task.done = !task.done;
            }
        });
    }

    save();
    render();
});

// Filter tasks
filters.addEventListener("click", function(e) {
    const filter = e.target.dataset.filter;

    if (!filter) return;

    currentFilter = filter;

    document.querySelectorAll(".filters button")
        .forEach(function(button) {
            button.classList.toggle(
                "active",
                button.dataset.filter === filter
            );
        });

    render();
});

// Clear completed tasks
clearButton.addEventListener("click", function() {
    tasks = tasks.filter(function(task) {
        return !task.done;
    });

    save();
    render();
});

// Initial display
render();
