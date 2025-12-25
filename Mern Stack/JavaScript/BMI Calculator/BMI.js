let weight=parseInt(prompt("Enter your weight"))
let height=parseFloat(prompt("Enter your height"))
const BMI=(w,h)=>{
    let result=w/(h**2)
    return result
}
bmi_val=BMI(weight,height)
console.log("BMI:"+bmi_val)
if (bmi_val<18.5){
    console.log("UNDERWEIGHT")
}else if (18.5<=bmi_val && bmi_val<=24.9){
    console.log("Normal weight")
}else if(25<=bmi_val && bmi_val<=29.9){
    console.log("OVER WEIGHT")
}else{
    console.log("OBESE")
}