const express = require("express");
const app = express();
const PORT = 8082;
app.get("/", (req, res) => {
  res.send("Hello world");
  res.send("Rahul");
});
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
console.log(app);
