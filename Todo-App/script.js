let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function displayTasks() {
    let list = document.getElementById("list");
    list.innerHTML = "";

    tasks.forEach(function(task, index) {
        let li = document.createElement("li");

        li.innerHTML = task +
        " <button onclick='deleteTask(" + index + ")'>Delete</button>";

        list.appendChild(li);
    });
}

function addTask() {
    let input = document.getElementById("task");

    if (input.value === "") {
        alert("Please enter a task");
        return;
    }

    tasks.push(input.value);

    localStorage.setItem("tasks", JSON.stringify(tasks));

    input.value = "";
    displayTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);

    localStorage.setItem("tasks", JSON.stringify(tasks));

    displayTasks();
}

displayTasks();
