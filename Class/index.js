// let a = document.getElementById("btn")
// // let b = document.getElementsByClassName("kp")
//    console.log(a)
//    a.innerHTML="Hello"
//    a.textContent="kp"
//    a.style.color="red"
//    a.style.backgroundColor="pink"
// // console.log(b)
//         // document.getElementsByTagName("h1")
//         // document.querySelector("#btn")
//         // let q=document.querySelectorAll(".kp")
//         // console.log(q)



// let a = document.getElementClassName("kp");
// // let c=document.getElementsByClassName("btn3")
// // let b = document.getElementsByClassName("kp");
//    // console.log(b[0])
//    // a.innerHTML="Hello"

// // console.log(b[0]);
// console.log(a);
// // b[0].addEventListener("click",func);
// b.addEventListener("click",func);
// function func(){
//    // b[0].style.backgroundColor="blue"
//    b.style.backgroundColor="blue"
//    c[0].style.backgroundColor="red"
// }
// console.log(c)


// let a=document.getElementsByClassName("kp")
// console.log(a[0])
// let b=document.getElementById("btn")
// console.log(b)
// b.addEventListener("click",func)
// function func(){
//    // b[0].style.backgroundColor="blue"
//    b.style.backgroundColor="red"
// }










let a=document.getElementsByClassName("kp")
console.log(a[0])
let b=document.getElementById("btn")
console.log(b)
let bool=true
// b.addEventListener("dblclick",func)
// b.addEventListener("mouseover",func)
b.addEventListener("mouseout",func)
b.style.backgrounColor="red"
function func(){
   // b[0].style.backgroundColor="blue"
   if(b.style.backgroundColor=="red"){
      b.style.backgroundColor="yellow"
   }
   else{
      b.style.backgroundColor="red"
   }
}
b.addElementListener("mousedown",func)

console.log(document.body.style.backgroundColor="green")
