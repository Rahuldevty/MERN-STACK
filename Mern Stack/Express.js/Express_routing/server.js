const express = require("express");
const userRouter = require("./express_router");
const app = express();
const PORT = 8082;
app.use("/users", userRouter);
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
