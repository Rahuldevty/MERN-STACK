const person={
    name:'Rahul',
    age:25,
    city:'Calicut'
};
const persons=['Rahul',30.8,"js",false]
person.isMarried=false
person.country='India'
person.courses=['js','python']
console.log(person)
const keys=Object.keys(person)
console.log(keys)
//.values
const values=Object.values(person)
//haspownproperty
const hasprop=person.hasOwnProperty('age')
//Object Assign
const target={name:"Rahul"}
const source={age:30,City:"Calicut"}
const result=Object.assign(target,source)
delete person.age
//freeze
//Object.freeze(person)
const user={
    name:'Prince',
    age:30,
    address:{
        street:'zc',
        city:'calicut',
    }
}
const userobj=[{name:'Alice',age:30,city:'New York'},
    {name:'Thomas',age:29,city:'India'}
]
console.log(userobj[0]["name"])
userobj.push({name:"David",age:29,city:"London"})
userobj[0].name='Rahul'
console.log(userobj)
