let div = document.getElementById("main");
document.addEventListener("keydown", changeBackground);
function changeBackground(e) {
  if (e.key === " " ) {
    
    let a = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);
    let c = Math.floor(Math.random() * 256);
    let f=div.style.backgroundColor = `rgb(${a}, ${b}, ${c})`;
   localStorage.setItem("randomnumber",f)
  }
}
let rando=localStorage.getItem("randomnumber")
div.style.backgroundColor =rando