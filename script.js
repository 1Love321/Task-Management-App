
// 1. Create an array to store tasks
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// 2. Select HTML elements
const taskForm = document.getElementById("taskForm");
const taskName = document.getElementById("taskName");
const category = document.getElementById("category");
const deadline = document.getElementById("deadline");
const status = document.getElementById("status");
const taskList = document.getElementById("taskList");
const filterTasks = document.getElementById("filterTasks");

// 3. Save tasks to localStorage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// 4. Add a task
function addTask(name, category, deadline, status) {
    const task = {
        id: Date.now(),
        name: name,
        category: category,
        deadline: deadline,
        status: status
    };

    tasks.push(task);

    saveTasks();
    renderTasks();
}

// 5. Update task status
function updateTaskStatus(taskId, newStatus) {
    const task = tasks.find(function(task) {
        return task.id === taskId;
    });

    if (task) {
        task.status = newStatus;

        saveTasks();
        renderTasks();
    }
}

// 6. Check if a task is overdue
function isOverdue(task) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const taskDeadline = new Date(task.deadline + "T00:00:00");

    return taskDeadline < today && task.status !== "complete";
}

// 7. Filter tasks
function filterTaskList() {
    const selectedFilter = filterTasks.value;

    if (selectedFilter === "all") {
        return tasks;
    }

    if (selectedFilter === "overdue") {
        return tasks.filter(function(task) {
            return isOverdue(task);
        });
    }

    return tasks.filter(function(task) {
        return task.status === selectedFilter;
    });
}

// 8. Display tasks on the webpage
function renderTasks() {
    taskList.innerHTML = "";

    const filteredTasks = filterTaskList();

    if (filteredTasks.length === 0) {
        taskList.textContent = "No tasks found.";
        return;
    }

    filteredTasks.forEach(function(task) {
        const taskElement = document.createElement("div");

        const heading = document.createElement("h3");
        heading.textContent = task.name;

        const categoryText = document.createElement("p");
        categoryText.textContent = "Category: " + task.category;

        const deadlineText = document.createElement("p");
        deadlineText.textContent = "Deadline: " + task.deadline;

        const statusText = document.createElement("p");
        statusText.textContent = "Status: " + task.status;

        if (isOverdue(task)) {
            statusText.textContent += " - OVERDUE";
        }

        // Create a dropdown to update task status
        const statusDropdown = document.createElement("select");

        statusDropdown.classList.add("status-select");
        statusDropdown.dataset.id = task.id;

        const options = [
            { value: "pending", text: "Pending" },
            { value: "in-progress", text: "In Progress" },
            { value: "complete", text: "Complete" }
        ];

        options.forEach(function(option) {
            const optionElement = document.createElement("option");

            optionElement.value = option.value;
            optionElement.textContent = option.text;

            if (task.status === option.value) {
                optionElement.selected = true;
            }

            statusDropdown.appendChild(optionElement);
        });

        taskElement.appendChild(heading);
        taskElement.appendChild(categoryText);
        taskElement.appendChild(deadlineText);
        taskElement.appendChild(statusText);
        taskElement.appendChild(statusDropdown);

        taskList.appendChild(taskElement);
    });
}

// 9. Listen for form submission
taskForm.addEventListener("submit", function(event) {
    event.preventDefault();

    addTask(
        taskName.value.trim(),
        category.value.trim(),
        deadline.value,
        status.value
    );

    taskForm.reset();
});

// 10. Listen for status changes
taskList.addEventListener("change", function(event) {
    if (event.target.classList.contains("status-select")) {
        const taskId = Number(event.target.dataset.id);

        updateTaskStatus(taskId, event.target.value);
    }
});

// 11. Listen for filter changes
filterTasks.addEventListener("change", function() {
    renderTasks();
});

renderTasks();
