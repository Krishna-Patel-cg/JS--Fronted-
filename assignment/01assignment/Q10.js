// let input1 = document.getElementById("inp1");
// let status = document.getElementById("status");
// let form = document.getElementById("main");
// let list = document.getElementById("list");

// form.addEventListener("submit", function (k) {
//     k.preventDefault();
    
//     let task = input1.value;
//     let stat = status.value;
//     if (task.trim() === "") return;
//     localStorage.setItem("ob",JSON.stringify(task))
//     let a=JSON.parse(localStorage.getItem("task")) || []
//     a.push(task)
//     console.log(a)
//     localStorage.setItem("task",JSON.stringify(a))
//     let li = document.createElement("li");
//     // li.innerHTML = `<p><h4>${task}</h4> <p>status: ${stat}</p></p>`;
//         li.innerHTML = `<h4>${task}</h4>`;
//     let btn = document.createElement("button");
//     btn.innerText = "Remove";
//     let p=document.getElementsByTagName("h4")
//     console.log(p)
//     // let text=p[0].innerHTML
//     // console.log(text)
//     btn.addEventListener("click", function () {
//         li.remove();
//         let newArr=a.filter(ele=>{
//         if(ele!==li.innerHTML){
//             return ele
//         }
//         newArr()
//     })
    
    
//     // console.log(newArr)
//     });
//     // let arr=["apple","mango","vegatable"]
    
    
//     li.appendChild(btn);
//     list.append(li);
//     input1.value = "";
// });






let input1 = document.getElementById("inp1");
let statusEl = document.getElementById("status"); // 'status' global/window name conflict se bachne ke liye
let form = document.getElementById("main");
let list = document.getElementById("list");

function getTasks() {
    return JSON.parse(localStorage.getItem("tasks")) || [];
}

function saveTasks(tasks) {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
    list.innerHTML = "";
    const tasks = getTasks();

    tasks.forEach((item) => {
        const li = document.createElement("li");
        li.innerHTML = `<h4>${item.text}</h4><small>Status: ${item.status}</small>`;

        const btn = document.createElement("button");
        btn.innerText = "Remove";

        btn.addEventListener("click", function () {
            const updatedTasks = getTasks().filter((t) => t.id !== item.id);
            saveTasks(updatedTasks);
            renderTasks();
        });

        li.appendChild(btn);
        list.appendChild(li);
    });
}

form.addEventListener("submit", function (k) {
    k.preventDefault();

    const text = input1.value.trim();
    const stat = statusEl ? statusEl.value : "";
    if (!text) return;

    const tasks = getTasks();
    tasks.push({
        id: Date.now(), // unique id
        text: text,
        status: stat
    });

    saveTasks(tasks);
    renderTasks();
    input1.value = "";
});

// Page refresh ke baad bhi tasks dikhane ke liye
renderTasks();

