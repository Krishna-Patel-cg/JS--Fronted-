let div=document.getElementById("div1")
let bt=document.getElementById("btn")
bt.addEventListener("click",function(){
    div.style.backgroundColor="green"
    bt.innerHTML="Clicked"
})