console.log("1.ADDITION")
console.log("2.SUBTRACTION")
console.log("3.DIVISION")
console.log("4.MULTIPLICATION")
console.log("5.EXIT")
let num1=parseInt(prompt("Enter a number:"));
let num2=parseInt(prompt("Enter a number:"));

function add(a,b){
    let result=a+b
    return result
}

const diff=(a,b)=>{
    let result=a-b
    return result
}

function mul(a,b){
    let result=a*b
    return result
}

const div=(a,b)=>{
    let result=a/b
    return result
}
let a=0
while(a==0){
    let choice=parseInt(prompt("Enter your choice:"))
    if (choice==1){
        console.log(add(num1,num2))
    }else if (choice==2){
        console.log(diff(num1,num2))
    }else if (choice==3){
        console.log(mul(num1,num2))
    }else if (choice==4){
        console.log(div(num1,num2))
    }else if (choice==5){
        a=1
    }else{
        console.log("Invalid")
    }
}