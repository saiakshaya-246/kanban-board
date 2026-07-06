let draggedCard = null;

// Load tasks when page opens
window.onload = function () {
    loadTasks();
};

// Add Task
function addTask() {

    const input = document.getElementById("taskInput");

    const text = input.value.trim();

    if (text === "") {
        alert("Please enter a task.");
        return;
    }

    createCard(text, "todo");

    input.value = "";

    saveTasks();
}

// Create Card
function createCard(text, columnId) {

    const card = document.createElement("div");

    card.className = "card";

    card.draggable = true;

    card.innerHTML = `
        <span>${text}</span>
        <button class="delete-btn" onclick="deleteCard(this)">×</button>
    `;

    card.addEventListener("dragstart", dragStart);

    card.addEventListener("dragend", dragEnd);

    document.getElementById(columnId).appendChild(card);

}

// Drag Start
function dragStart() {

    draggedCard = this;

    this.classList.add("dragging");

}

// Drag End
function dragEnd() {

    this.classList.remove("dragging");

    saveTasks();

}

// Allow Drop
function allowDrop(event) {

    event.preventDefault();

    event.currentTarget.classList.add("drag-over");

}

// Drop
function drop(event) {

    event.preventDefault();

    event.currentTarget.classList.remove("drag-over");

    if (draggedCard) {

        event.currentTarget.appendChild(draggedCard);

        saveTasks();

    }

}

// Delete Card
function deleteCard(button) {

    button.parentElement.remove();

    saveTasks();

}

// Save to Local Storage
function saveTasks() {

    const data = {

        todo: [],
        progress: [],
        done: []

    };

    ["todo", "progress", "done"].forEach(column => {

        const cards = document.querySelectorAll(`#${column} .card`);

        cards.forEach(card => {

            data[column].push(

                card.querySelector("span").innerText

            );

        });

    });

    localStorage.setItem("kanbanData", JSON.stringify(data));

}

// Load from Local Storage
function loadTasks() {

    const saved = JSON.parse(

        localStorage.getItem("kanbanData")

    );

    if (!saved) return;

    ["todo", "progress", "done"].forEach(column => {

        document.getElementById(column).innerHTML = "";

        saved[column].forEach(task => {

            createCard(task, column);

        });

    });

}