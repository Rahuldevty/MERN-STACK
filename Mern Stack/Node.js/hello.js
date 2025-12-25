console.log("hello from node js");
const current_time = new Date();
console.log(current_time);
const numbers = [1, 2, 3];
const [a, b, c] = numbers;
console.log(a + b + c);
const person = {
  name: "Rahul",
  age: 20,
};
const { name, age } = person;
console.log(name);
