let para1=document.getElementById('p1')
let para2=document.getElementById('p2')
let click=document.getElementById('btn')
click.addEventListener("click",function(){
    para1.innerHTML=para2.innerHTML
})