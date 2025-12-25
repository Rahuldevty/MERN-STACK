let fruits=['apple','orange','mango']
fruits.push('pineapple')
console.log(fruits)
let acces_app=fruits[0]
console.log(acces_app)
fruits.pop()
fruits.shift()
fruits.unshift('lemon')
let vege=['peas','tomato']
let new_arr=fruits.concat(vege)
let slice_arr=new_arr.slice(0,4)
console.log(slice_arr.length)