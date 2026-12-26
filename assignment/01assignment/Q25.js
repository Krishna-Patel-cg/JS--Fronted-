let para=document.getElementById("pp")
let btn=document.getElementById("btn")
let f=false
btn.addEventListener("click",function(){
    if(!f){
        para.style.backgroundColor="white"
        para.style.color="black"
        f=true
    }else{
        para.style.backgroundColor="black"
        para.style.color="white"
        f=false
    }
}) 
