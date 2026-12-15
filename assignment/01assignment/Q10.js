let input1=document.getElementById("inp1")
let status=document.getElementById("status")
let form=document.getElementById("main")
let list =document.getElementById("list")
let div2=document.getElementById("div2")

const students = [
  { id: 1, name: "Aarav Sharma", age: 20, contact: "9876543210", image: "https://i.pravatar.cc/150?img=1" },
  { id: 2, name: "Priya Verma", age: 21, contact: "9876543211", image: "https://i.pravatar.cc/150?img=2" },
  { id: 3, name: "Rahul Singh", age: 19, contact: "9876543212", image: "https://i.pravatar.cc/150?img=3" },
  { id: 4, name: "Ananya Gupta", age: 22, contact: "9876543213", image: "https://i.pravatar.cc/150?img=4" },
  { id: 5, name: "Rohan Kumar", age: 20, contact: "9876543214", image: "https://i.pravatar.cc/150?img=5" },
  { id: 6, name: "Sneha Patel", age: 21, contact: "9876543215", image: "https://i.pravatar.cc/150?img=6" },
  { id: 7, name: "Vikram Yadav", age: 23, contact: "9876543216", image: "https://i.pravatar.cc/150?img=7" },
  { id: 8, name: "Neha Mishra", age: 19, contact: "9876543217", image: "https://i.pravatar.cc/150?img=8" },
  { id: 9, name: "Arjun Mehta", age: 22, contact: "9876543218", image: "https://i.pravatar.cc/150?img=9" },
  { id: 10, name: "Kavya Joshi", age: 20, contact: "9876543219", image: "https://i.pravatar.cc/150?img=10" },
  { id: 11, name: "Aditya Chauhan", age: 21, contact: "9876543220", image: "https://i.pravatar.cc/150?img=11" },
  { id: 12, name: "Pooja Agarwal", age: 19, contact: "9876543221", image: "https://i.pravatar.cc/150?img=12" },
  { id: 13, name: "Karan Malhotra", age: 23, contact: "9876543222", image: "https://i.pravatar.cc/150?img=13" },
  { id: 14, name: "Ishita Saxena", age: 20, contact: "9876543223", image: "https://i.pravatar.cc/150?img=14" },
  { id: 15, name: "Siddharth Jain", age: 22, contact: "9876543224", image: "https://i.pravatar.cc/150?img=15" },
  { id: 16, name: "Meera Nair", age: 21, contact: "9876543225", image: "https://i.pravatar.cc/150?img=16" },
  { id: 17, name: "Manish Tiwari", age: 19, contact: "9876543226", image: "https://i.pravatar.cc/150?img=17" },
  { id: 18, name: "Riya Kapoor", age: 22, contact: "9876543227", image: "https://i.pravatar.cc/150?img=18" },
  { id: 19, name: "Varun Das", age: 20, contact: "9876543228", image: "https://i.pravatar.cc/150?img=19" },
  { id: 20, name: "Simran Kaur", age: 21, contact: "9876543229", image: "https://i.pravatar.cc/150?img=20" },
  { id: 21, name: "Akash Saini", age: 23, contact: "9876543230", image: "https://i.pravatar.cc/150?img=21" },
  { id: 22, name: "Divya Reddy", age: 20, contact: "9876543231", image: "https://i.pravatar.cc/150?img=22" },
  { id: 23, name: "Mohit Bansal", age: 19, contact: "9876543232", image: "https://i.pravatar.cc/150?img=23" },
  { id: 24, name: "Aditi Thakur", age: 22, contact: "9876543233", image: "https://i.pravatar.cc/150?img=24" },
  { id: 25, name: "Nikhil Pandey", age: 21, contact: "9876543234", image: "https://i.pravatar.cc/150?img=25" },
  { id: 26, name: "Tanvi Shah", age: 20, contact: "9876543235", image: "https://i.pravatar.cc/150?img=26" },
  { id: 27, name: "Deepak Rawat", age: 23, contact: "9876543236", image: "https://i.pravatar.cc/150?img=27" },
];

function displaycard(){
    for (let i=0;i<students.length;i++){
        console.log(students[i])
        let contaneir=document.createElement("div")
        contaneir.innerHTML=` <h3>name:   ${students[i].name}  </h3> <p> age :  ${students[i].age  }</p>  <img src="${students[i].image}">`
        div2.append(contaneir)
        contaneir.style.border="solid"
        div2.style.display="flex"
        div2.style.flexWrap="wrap"
    }
}
displaycard()


form.addEventListener("submit",function(k){
    k.preventDefault()
    input1.innerHTML=""
    let task=input1.value
    let stat=status.value
    console.log(task +" "+ stat)
    let li=document.createElement("li")
    let btn=document.createElement("button")
    btn.innerHTML="Delete"
    li.innerHTML=`<h4>${task} </h4>   <p>status:${stat}`
    li.appendChild(btn)
    list.append(li)
    let s=document.getElementById("stat")
    // s.addEventListener("click",function(){
    //     if(stat=="pending"){
    //         s.innerHTML="in progress"
    //     }
    // })
    btn.addEventListener("click",function(){
        li.remove()
    })
})