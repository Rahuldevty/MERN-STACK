const btnel=document.querySelector(".btn1")
const btn2el=document.querySelector(".btn2")
const titlel=document.querySelector(".title")
const resetBtn=document.querySelector(".reset")
const bodyel=document.querySelector(".body")

btnel.addEventListener("click",function(){
    bodyel.style.backgroundColor="yellow"

})
btn2el.addEventListener("click",()=>{
    titlel.style.fontSize="90px";
})
resetBtn.addEventListener("click",function(){
    bodyel.style.backgroundColor=""
})