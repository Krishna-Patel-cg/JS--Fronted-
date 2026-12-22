let btn = document.getElementById("btn");
let body = document.getElementById("main");
let a = false;

btn.addEventListener("click", function () {
  if (!a) {
    btn.innerHTML = "Unlocked";
    body.style.backgroundColor = "green";
    a = true;
  } else {
    btn.innerHTML = "Locked";
    body.style.backgroundColor = "red";
    a = false;
  }
});