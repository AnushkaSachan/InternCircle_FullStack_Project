const taskForm = document.getElementById("taskForm"); 
const taskInput = document.getElementById("taskInput"); 
const taskList = document.getElementById("taskList"); 
const total = document.getElementById("total"); 
const completed = document.getElementById("completed"); 
const pending = document.getElementById("pending"); 
const emptyMessage = document.getElementById("emptyMessage"); 
let tasks = []; 
taskForm.addEventListener("submit", function(event) {  
    event.preventDefault();  
    const taskName = taskInput.value.trim();  
    if (taskName === "") {  
        return;  
    }  
    tasks.push({  
        name: taskName,  
        done: false  
    });  
    taskInput.value = "";  
    showTasks(); 
}); 
function showTasks() {  
    taskList.innerHTML = "";  
    tasks.forEach(function(task, index) {  
        const li = document.createElement("li");  
        if (task.done) {  
            li.classList.add("done");  
        }  
        const checkbox = document.createElement("input");  
        checkbox.type = "checkbox";  
        checkbox.checked = task.done;  
        checkbox.addEventListener("change", function() {  
            task.done = checkbox.checked;  
            showTasks();  
        });  
        const span = document.createElement("span");  
        span.className = "task-text";  
        span.textContent = task.name;  
        const deleteButton = document.createElement("button");  
        deleteButton.textContent = "Delete";  
        deleteButton.className = "delete-btn";  
        deleteButton.addEventListener("click", function() {  
            tasks.splice(index, 1);  
            showTasks();  
        });  
        li.appendChild(checkbox);  
        li.appendChild(span);  
        li.appendChild(deleteButton);  
        taskList.appendChild(li);  
    });  
    const doneCount = tasks.filter(function(task) { return task.done; }).length;  
    total.textContent = tasks.length;  
    completed.textContent = doneCount;  
    pending.textContent = tasks.length - doneCount;  
    emptyMessage.style.display = tasks.length === 0 ? "block" : "none";