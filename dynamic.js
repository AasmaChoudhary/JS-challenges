// let textInput = document.getElementById("textinput");
// let priorityTask = document.getElementById("prioritytask");
// let addBtn = document.getElementById("addtask");
// let taskList = document.getElementById("tasklist");
// let taskStatus = document.getElementById("filtertask");
// let sortBtn = document.getElementById("sorttask");
// addBtn.addEventListener("click", function(){
//     let task = textInput.value
//     let priority = priorityTask.value;
//     let status = taskStatus.value;
//     if (task == ""){
//         alert("Enter the Task");
//     }
//     else{
//         let list = document.createElement("li");
//         list.textContent = task + "  " + priority + "  " +  status;
//         taskList.appendChild(list);
//     }
//     textInput.value = "";
//     priorityTask.value = "";
//     status.value = "Pending";
// });

// Fetch all elements at top
let textInput = document.getElementById("textinput");
let priorityTask = document.getElementById("prioritytask");
let addTaskBtn = document.getElementById("addtask");
let filterTask = document.getElementById("filtertask");
let sortTaskBtn = document.getElementById("sorttask");
let taskList = document.getElementById("tasklist");

let tasks = [];
let asc = true;

addTaskBtn.addEventListener("click", function () {
  if (textInput.value === "") return;

  tasks.push({
    name: textInput.value,
    priority: priorityTask.value,
    status: "Pending"
  });

  textInput.value = "";
  showTasks();
});

filterTask.addEventListener("change", showTasks);

sortTaskBtn.addEventListener("click", function () {
  let order = { High: 1, Medium: 2, Low: 3 };

  tasks.sort((a, b) =>
    asc ? order[a.priority] - order[b.priority]
        : order[b.priority] - order[a.priority]
  );

  asc = !asc;
  showTasks();
});

function showTasks() {
  taskList.innerHTML = "";
  let filter = filterTask.value;

  tasks.forEach((task, index) => {
    if (filter !== "All" && task.status !== filter){
        return;
    }
    let div = document.createElement("div");
    div.innerText = task.name + " - " + task.priority + " - " + task.status;

    let toggleBtn = document.createElement("button");
    toggleBtn.innerText = "Toggle";
    toggleBtn.addEventListener("click", function () {
      task.status = task.status === "Pending" ? "Completed" : "Pending";
      showTasks();
    });

    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.addEventListener("click", function () {
      tasks.splice(index, 1);
      showTasks();
    });

    div.append(toggleBtn, deleteBtn);
    taskList.appendChild(div);
  });
}
