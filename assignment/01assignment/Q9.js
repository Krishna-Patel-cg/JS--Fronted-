let btns=document.getElementById("btn")
let hilight=document.getElementById("hh")
btns.addEventListener("click",function(){
    let arr=[{
    quide:"1",
    author:"Mahadevi Verma"
    },
    {
        quide:"2",
        author:"Rama nujan"
    },
    {
        quide:"3",
        author:"Karan"
    },
    {
        quide:"4",
        author:"APJ"
    },
    {
        quide:"5",
        author:"Ravindra"
    },
    {
        quide:"6",
        author:"Nehru"
    },
    {
        quide:"7",
        author:"Premchandra"
    }]
    console.log(hilight)
    let ran=Math.floor(Math.random()*7)
    console.log(arr[2].quide)
    hilight.innerHTML=`Quote : ${arr[ran].quide} <br> Author : ${arr[ran].author}`
    
})

