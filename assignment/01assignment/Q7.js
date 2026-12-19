let h2 = document.querySelector(".h2");
let plus = document.querySelector(".plus");
let minus = document.querySelector(".minus");
let reset = document.querySelector(".reset");

let count = Number(localStorage.getItem("number")) || 0;
let savedColor = localStorage.getItem("backColor") || "white";

h2.textContent = count;
document.body.style.backgroundColor = savedColor;

plus.addEventListener("click", function () {
  count++;
  h2.textContent = count;
  localStorage.setItem("number", count);

  document.body.style.backgroundColor = "green";
  localStorage.setItem("backColor", "green");
});

minus.addEventListener("click", function () {
  if (count > 0) {
    count--;
    h2.textContent = count;
    localStorage.setItem("number", count);

    document.body.style.backgroundColor = "red";
    localStorage.setItem("backColor", "red");
  }
});

reset.addEventListener("click", function () {
  count = 0;
  h2.textContent = count;
  localStorage.setItem("number", count);

  document.body.style.backgroundColor = "white";
  localStorage.setItem("backColor", "white");
});
let numM=localStorage.getItem("backColor")
let nums=localStorage.getItem("number")
h2.innerHTML=nums
document.body.style.backgroundColor=numM