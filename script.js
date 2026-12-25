// Find the elements in our HTML

const taskInput = document.getElementById("taskInput");

const addTaskButton = document.getElementById("addTaskButton");

const taskList = document.getElementById("taskList");


// Function to add a new task

function addTask() {

    const taskText = taskInput.value.trim();

    // Do not add an empty task

    if (taskText === "") {
        return;
    }

    // Create a new list item

    const li = document.createElement("li");

    // Create a checkbox

    const checkbox = document.createElement("input");

    checkbox.type = "checkbox";

    // Create the task text

    const span = document.createElement("span");

    span.textContent = taskText;

    // Create a label

    const label = document.createElement("label");

    label.appendChild(checkbox);
    label.appendChild(span);

    // Strike through completed tasks

    checkbox.addEventListener("change", function() {

        li.classList.toggle("completed", checkbox.checked);

    });

    // Create a delete button

    const deleteButton = document.createElement("button");

    deleteButton.textContent = "Delete";

    deleteButton.className = "delete-btn";

    deleteButton.addEventListener("click", function() {

        li.remove();

    });

    // Put everything together

    li.appendChild(label);

    li.appendChild(deleteButton);

    // Add task to website

    taskList.appendChild(li);

    // Clear the input box

    taskInput.value = "";

}


// When the Add Task button is clicked

addTaskButton.addEventListener("click", addTask);


// Allow Enter key to add a task

taskInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        addTask();
    }

});