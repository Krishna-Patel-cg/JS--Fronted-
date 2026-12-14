let pp=document.getElementById("para")
let btn=document.getElementById("btn")
btn.addEventListener("click",function(){
    pp.innerHTML="Create a paragraph with the text “Click the button” and a button. On click, change the paragraph text to “Button was clicked!” using innerHTML."
    btn.innerHTML="Button was clicked"
})