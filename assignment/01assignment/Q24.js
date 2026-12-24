let box=document.getElementById("div1")
let massage=document.getElementById("hh")
let btn=document.getElementById("btn")
f=false
btn.addEventListener("click",function(){
    if(!f){
        massage.innerHTML="Online"
        box.style.backgroundColor="green"
        f=true
    }else{
        massage.innerHTML="Ofline"
        box.style.backgroundColor="red"
        f=false
    }
})