function addTask() {
    let taskInput = document.getElementById("taskInput");
    let taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    let taskList = document.getElementById("taskList");

    let li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between align-items-center";

    let span = document.createElement("span");
    span.className = "task-text";
    span.innerText = taskText;

    let completeBtn = document.createElement("button");
    completeBtn.className = "btn btn-success btn-small";
    completeBtn.innerText = "Done";
    completeBtn.onclick = function () {
        span.classList.toggle("completed");
    };

    let deleteBtn = document.createElement("button");
    deleteBtn.className = "btn btn-danger btn-small";
    deleteBtn.innerText = "Delete";
    deleteBtn.onclick = function () {
        li.remove();
    };

    let btnBox = document.createElement("div");
    btnBox.appendChild(completeBtn);
    btnBox.appendChild(deleteBtn);

    li.appendChild(span);
    li.appendChild(btnBox);

    taskList.appendChild(li);
    taskInput.value = "";
}
