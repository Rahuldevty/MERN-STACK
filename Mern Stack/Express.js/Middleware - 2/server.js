const express = require("express");
const app = express();
const PORT = 8082;
app.use(express.json());
//appln level middleware
app.use((req, res, next) => {
  console.log(
    `Request recieved at:${new Date().toISOString()} for ${req.method} to ${
      req.path
    }`
  );
  console.log("I am an application middleware");
  next();
});
app.get("/", (req, res) => {
  console.log(req.body);
  res.json({ message: "Welcome to the main app" });
});
app.post("/books", (req, res) => {
  console.log(req.body);
  res.json({ message: "Welcome to the app" });
});
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
