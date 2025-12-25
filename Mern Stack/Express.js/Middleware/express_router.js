const express = require("express");
const userRouter = express.Router();
userRouter.get("/", (req, res) => {
  res.json({ message: "All users fetched" });
});
userRouter.get("/:id", (req, res) => {
  res.json({ message: "user fetched" });
});
userRouter.put("/:id", (req, res) => {
  res.json({ message: "Users updated" });
});
module.exports = userRouter;
