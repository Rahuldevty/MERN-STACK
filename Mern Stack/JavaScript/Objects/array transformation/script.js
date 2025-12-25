let numbers=[1,2,3]
numbers.forEach(function(num){
    console.log(num)
})
const pdt=[{name:'Laptop',stock:5,price:10000},
    {name:"Phone",stock:2,price:1000},
    {name:'ps5',stock:3,price:3000}
]
pdt.forEach(function(x){
    console.log(x.name)
})
const double_arr=numbers.map(function(num){
    return num*2
})
console.log("doubled",double_arr)
console.log("og",numbers)
const new_price=pdt.map((product)=>{
    return {
        name:product.name,
        stock:product.stock,
        price:product.price*0.9
    }
})
console.log(new_price)
const numbers1=[1,2,3,4,5,6]
const total_sum=pdt.reduce(function(accumulator,product){
    return accumulator+product.stock+product.price
},0)
console.log(total_sum)
const foundnum=numbers1.filter(function(num){
    return num>3
})
console.log(foundnum)
