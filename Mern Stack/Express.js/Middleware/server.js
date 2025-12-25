const express = require("express");
const userRouter = require("./express_router");
const isauthenticated = require("./authentication");
const app = express();
const PORT = 8082;
app.get("/users", (req, res) => {
  res.json({ message: "Welcome to the main app" });
});
app.use("/users", isauthenticated, userRouter);
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
