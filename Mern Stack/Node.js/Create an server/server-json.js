const http = require("http");
const server = http.createServer((req, res) => {
  console.log(`Recieved ${req.method} request for:${req.url}`);
  res.setHeader("Content-Type", "application/json");
  if ((req.url === "/") & (req.method === "GET")) {
    res.statusCode = 200;
    res.end(JSON.stringify({ message: "Welcome to the API!" }));
  } else if ((req.url === "/users") & (req.method === "GET")) {
    res.statusCode = 200;
    const users = [{ id: 1, name: "Rahul" }];
    res.end(JSON.stringify({ users }));
  } else if ((req.url === "/product") & (req.method === "GET")) {
    res.statusCode = 200;
    const products = [{ id: 1, pdt_name: "Laptop" }];
    res.end(JSON.stringify({ products }));
  } else {
    res.statusCode = 404;
    res.end("ERROR");
  }
});
const PORT = 5000;
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
