let massage=document.getElementById("hh")
let btn=document.getElementById("btn")
let f=false
btn.addEventListener("click",function(){
    if(!f){
        massage.style.backgroundColor="red"
        massage.innerHTML="Hide"
        f=true
    }else{
        massage.innerHTML="Show"
        massage.style.backgroundColor="green"
        f=false
    }
})