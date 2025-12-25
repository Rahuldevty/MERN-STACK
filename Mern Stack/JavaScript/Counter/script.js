let count=0
const counterel=document.getElementById("Counter")
const increasebtn=document.querySelector(".btn1")
const decreasebtn=document.querySelector(".btn2")
const increase10=document.querySelector(".btn3")
const resetbtn=document.querySelector(".btn4")

increasebtn.addEventListener('click',function(){
    count++
    counterel.textContent=count
})
decreasebtn.addEventListener('click',()=>{
    count--
    counterel.textContent=count
})
increase10.addEventListener('click',function(){
    count+=10
    counterel.textContent=count
})
resetbtn.addEventListener('click',()=>{
    count=0
    counterel.textContent=count
})