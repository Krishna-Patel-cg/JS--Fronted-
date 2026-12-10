const text = document.getElementById("int");
const Count = document.getElementById("count");
text.addEventListener("input", function () {
    const length = text.value.length;
    Count.innerHTML = `You are typing character number is ${length}`;
    if (length > 40) {
       Count.style.color = "red";
       Count.style.fontSize="5vw"
    } else {
      Count.style.color = "black";
    }
});
