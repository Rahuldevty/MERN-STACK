const parentel=document.getElementById("parent")
console.log(parentel.childNodes)
parentel.childNodes.forEach((el)=>{
    console.log(el.nodeType)
})
console.log(parentel.children)