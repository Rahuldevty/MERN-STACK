console.log("Command Line");
function greetUser(name) {
  console.log(`good day:${name}`);
}
const getUser = process.argv[2];
greetUser(getUser);
