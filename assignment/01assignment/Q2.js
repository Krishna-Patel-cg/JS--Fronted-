let heading=document.getElementById("hh")
let bt=document.getElementById("btn")

bt.addEventListener("click",function(){
    heading.innerHTML="Welcome to document object model class";
    heading.style.backgroundColor="red"
    heading.style.color="blue"
    heading.style.fontSize="10vw"
});