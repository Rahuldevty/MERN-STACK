
const check=()=>{
    const ageel=document.getElementById('age1')
    const age=ageel.value
    console.log(age)
    let message=""
    if(age>=25){
        message="Eligible for driving license\nEligible for drink\nEligible to vote"
    }
    else if(age>=18){
        message="Eligible for driving license\nNot Eligible for drink\nEligible to vote"
    }else{
        message="Not Eligible for driving license\nNot Eligible for drink\nNot Eligible to vote"
    }
    const msg1=document.createElement("p")
    msg1.textContent=message
    document.getElementById("result").appendChild(msg1)
}