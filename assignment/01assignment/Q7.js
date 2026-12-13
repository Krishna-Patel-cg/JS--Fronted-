
let count = 0;
let h2 = document.querySelector(".h2");
let plus = document.querySelector(".plus");
let minus = document.querySelector(".minus");
let reset = document.querySelector(".reset");

plus.addEventListener("click", function () {
  count++;
  h2.innerHTML = count;
  document.body.style.backgroundColor="green"
});

minus.addEventListener("click", function () {
  if (count > 0) {
    count--;
    document.body.style.backgroundColor="red"
  }
  h2.innerHTML = count;
});

reset.addEventListener("click", function () {
  count = 0;
  document.body.style.backgroundColor="white"
  h2.innerHTML = count;
  
});