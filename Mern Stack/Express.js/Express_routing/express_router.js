const express = require("express");
const userRouter = express.Router();
userRouter.route("/").get((req, res) => {
  res.json({ message: "All users fetched" });
});
userRouter
  .route("/:id")
  .get((req, res) => {
    res.json({ message: "user fetched" });
  })
  .put((req, res) => {
    res.json({ message: "Users updated" });
  })
  .delete((req, res) => {
    res.json({ message: "user deleted" });
  });
module.exports = userRouter;
