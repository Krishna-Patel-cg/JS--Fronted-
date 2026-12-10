let div=document.getElementById("div1")
let bt=document.getElementById("btn")
bt.addEventListener("dblclick",function(){
    div.style.backgroundColor="green"
    bt.innerHTML="Clicked"
})