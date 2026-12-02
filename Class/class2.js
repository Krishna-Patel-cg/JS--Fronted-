// let btn=document.getElementById("btn")
// btn.addEventListener("click",changeBackground);
// function changeBackground(){
//     console.log("in function")
//     let a =Math.floor(Math.random()*256)
//     let b =Math.floor(Math.random()*256)
//     let c =Math.floor(Math.random()*256)
//     // console.log(a)
//     document.body.style.background=`rgb(${a},${b},${c})`
// }


// KeyEvent  (Keydown) 

// let btn=document.getElementById("btn")
// btn.addEventListener("keydown",changeBackground);
// function changeBackground(e){
//     if (e,key)
//     console.log("in function")
//     let a =Math.floor(Math.random()*256)
//     let b =Math.floor(Math.random()*256)
//     let c =Math.floor(Math.random()*256)
//     // console.log(a)
//     document.body.style.background=`rgb(${a},${b},${c})`
// }

// let input1 = document.getElementById("input1")
// input1.addEventListener("keydown",key)
// function key(e){
//     if(e.key == "m" | "a" | "r" | "k"){
//         let a =Math.floor(Math.random()*256)
//     let b =Math.floor(Math.random()*256)
//     let c =Math.floor(Math.random()*256)
//     // console.log(a)
//     document.body.style.background=`rgb(${a},${b},${c})`
//     }
// }


// // KeyEvent  (Keyup) 

// let btn=document.getElementById("btn")
// btn.addEventListener("keyup",changeBackground);
// function changeBackground(e){
//     if (e,key)
//     console.log("in function")
//     let a =Math.floor(Math.random()*256)
//     let b =Math.floor(Math.random()*256)
//     let c =Math.floor(Math.random()*256)
//     // console.log(a)
//     document.body.style.background=`rgb(${a},${b},${c})`
// }

// let input1 = document.getElementById("input1")
// input1.addEventListener("keyup",key)
// function key(e){
//     if(e.key == "m" | "a" | "r" | "k"){
//         let a =Math.floor(Math.random()*256)
//     let b =Math.floor(Math.random()*256)
//     let c =Math.floor(Math.random()*256)
//     // console.log(a)
//     document.body.style.background=`rgb(${a},${b},${c})`
//     }
// }


// KeyEvent  (Keypress) 

let btn=document.getElementById("btn")
btn.addEventListener("click",changeBackground);
function changeBackground(e){
    if (e,key)
    console.log("in function")
    let a =Math.floor(Math.random()*256)
    let b =Math.floor(Math.random()*256)
    let c =Math.floor(Math.random()*256)
    let d =Math.floor(Math.random()*256)
    // console.log(a)
    head.style.background = `green`;
    btn.style.background="red"
    document.body.style.background=`rgb(${a},${b},${c})`
}

let input1 = document.getElementById("input1")
input1.addEventListener("keypress",key)
function key(e){
    if(e.key == "m" | "a" | "r" | "k"){
        let a =Math.floor(Math.random()*256)
    let b =Math.floor(Math.random()*256)
    let c =Math.floor(Math.random()*256)
    // console.log(a)
    document.body.style.background=`rgb(${a},${b},${c})`
    }
}