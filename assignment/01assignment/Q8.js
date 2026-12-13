let light=document.getElementById("white")
let dark=document.getElementById("black")
let paragraph=document.getElementById("para")

light.addEventListener("click",function(){
    if (light.innerHTML==="Dark"){
        paragraph.style.color="white"
        document.body.style.backgroundColor="black"
        light.innerHTML="Light"
    }else{
        document.body.style.backgroundColor="white"
        light.innerHTML="Dark"
        paragraph.style.color="black"
    }
})