const http = require("http");
const url = require("url");
console.log(http);
const requesthandle = (req, res) => {
  const passedurl = url.parse(req.url, true);
  if (req.url === "/about" && req.method === "GET") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Welcome to About");
  } else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end(" 404 Error");
  }
};
const server = http.createServer(requesthandle);
const PORT = 3000;
server.listen(PORT, () => {
  console.log(`The server is running on http://localhost:${PORT}`);
});
