let name=document.getElementById("int")
let password=document.getElementById("pass")
let submit=document.getElementById("btn")
let massage=document.getElementById("tnk")
submit.addEventListener("click",function(k){
    k.preventDefault()  
    submit.innerHTML="submitted"
    massage.innerHTML="Thank you"
    name.value=""
    password.value=""
})