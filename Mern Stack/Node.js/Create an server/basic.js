const http = require("http");
const server = http.createServer((req, res) => {
  console.log(`Recieved ${req.method} request for:${req.url}`);
  res.writeHead(404, { "content-type": "text/plain" });
  res.end("hello world, this is my first nodejs server");
});
const PORT = 5000;
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log(`Press Ctrl+C to stop the server`);
});
