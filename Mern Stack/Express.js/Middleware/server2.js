const express = require("express");
const app = express();
const PORT = 8082;

// Serve static files from the "public" folder (optional)
app.use(express.static("public"));

// POST endpoint
app.post("/books", (req, res) => {
  res.json({ message: "Hello users" });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
