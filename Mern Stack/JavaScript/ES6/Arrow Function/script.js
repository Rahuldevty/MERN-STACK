const multiply=(a,b)=>a*b
const result=multiply(2,3)
console.log(result)
const greet=(name)=>{
    return `Hello,${name}`
}
console.log(greet('Rahul'))
const sqr=x=> x*x
const sqrn=sqr(5)
console.log(sqrn)
const random=()=>Math.random()
console.log(random())
const getuser=()=>{
    return {
        name:'Rahul',
        age:22
    }
}
console.log(getuser())