let input1 = document.getElementById("inp1");
let status = document.getElementById("status");
let form = document.getElementById("main");
let list = document.getElementById("list");

form.addEventListener("submit", function (k) {
    k.preventDefault();
    
    let task = input1.value;
    let stat = status.value;
    if (task.trim() === "") return;
    localStorage.setItem("ob",JSON.stringify(task))
    let a=JSON.parse(localStorage.getItem("task")) || []
    a.push(task)
    console.log(a)
    localStorage.setItem("task",JSON.stringify(a))
    let li = document.createElement("li");
    // li.innerHTML = `<p><h4>${task}</h4> <p>status: ${stat}</p></p>`;
        li.innerHTML = `<h4>${task}</h4>`;
    let btn = document.createElement("button");
    btn.innerText = "Remove";
    let p=document.getElementsByTagName("h4")
    console.log(p)
    // let text=p[0].innerHTML
    // console.log(text)
    btn.addEventListener("click", function () {
        li.remove();
        let newArr=a.filter(ele=>{
        if(ele!=="li.innerHtml"){
            return ele
        }
    })
    
    // console.log(newArr)
    });
    // let arr=["apple","mango","vegatable"]
    
    
    li.appendChild(btn);
    list.append(li);
    input1.value = "";
});

