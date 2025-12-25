const express = require("express");
const postrouter = express.Router();
postrouter.get("/", (req, res) => {
  res.json({ message: "Users fetched" });
});
