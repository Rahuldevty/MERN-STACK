const fs = require("fs");
const dataBuffer = fs.readFileSync("./sample.txt");
const content = dataBuffer.toString();
console.log(content);

fs.readFile("sample.txt", "utf-8", (err, content) => {
  if (err) {
    console.log(err);
    throw err;
  } else {
    console.log(content);
  }
});

fs.writeFile("sample.txt", " some new content", (err) => {
  if (err) {
    console.log(err);
    return;
  } else {
    console.log("Content Generated");
  }
});

fs.appendFile("sample.txt", " has been appended", (err) => {
  if (err) {
    console.log(err);
    return;
  } else {
    console.log("Content Appended");
  }
});

fs.access("sample.txt", fs.constants.F_OK, (err) => {
  if (err) {
    console.log("File doesn't exist");
  } else {
    console.log("File exists");
  }
});

//fs.unlink("sample.txt", (err) => {
//if (err) {
// console.log(err);
// return;
// } else {
//console.log("File has been deleted");
// }
//});

const fs2 = require("fs/promises");
const readFile = async () => {
  try {
    const content = await fs2.readFile("sample.txt", "utf-8");
    console.log(content);
  } catch (error) {
    console.log(error);
  }
};
readFile();
