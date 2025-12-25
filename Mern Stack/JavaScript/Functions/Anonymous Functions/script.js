(function(){
   console.log("Hello")
})();
(function(a,b){
    let result=a+b
    console.log(result)
})(2,3);
((a,b)=>{
  let result=a+b
  console.log(result)
})(10,15)

const mult=function(a=1,b=2){
    const result=a*b
    console.log(result)
}
mult(10)