const path = require("path");
console.log(path.basename("/users"));
console.log(path.dirname("/users"));
console.log(path.extname("/users/rahul"));
console.log(path.join("/users", "files", "test.txt"));
console.log(path.resolve("test.txt"));
console.log(__filename);
console.log(__dirname);
