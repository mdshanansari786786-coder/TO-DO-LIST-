const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

// Add task
addBtn.addEventListener("click", addTask);

// Allow Enter key to add task
taskInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        addTask();
    }
});

function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === "") return;

    // Create list item
    const li = document.createElement("li");
    li.className = "task-item";

    // Task text
    const span = document.createElement("span");
    span.textContent = taskText;

    // Mark complete toggle
    span.addEventListener("click", () => {
        li.classList.toggle("completed");
    });

    // Remove button
    const removeBtn = document.createElement("button");
    removeBtn.textContent = "X";
    removeBtn.className = "remove-btn";

    removeBtn.addEventListener("click", () => {
        li.remove();
    });

    // Append to list
    li.appendChild(span);
    li.appendChild(removeBtn);
    taskList.appendChild(li);

    // Clear input
    taskInput.value = "";
}
