const http = require("http");
const server = http.createServer((req, res) => {
  console.log(`Recieved ${req.method} request for:${req.url}`);
  res.setHeader("Content-Type", "text/plain");
  if ((req.url === "/") & (req.method === "GET")) {
    res.statusCode = 200;
    res.end("Welcome to the Homepage");
  } else if (req.url === "/about" && req.method === "GET") {
    res.statusCode = 200;
    res.end("Welcome to the About page");
  } else if (req.url === "/contact" && req.method === "GET") {
    res.statusCode = 200;
    res.end("Contact us at");
  } else {
    res.statusCode = 404;
    res.end("Page 404 Error");
  }
});
const PORT = 5000;
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
