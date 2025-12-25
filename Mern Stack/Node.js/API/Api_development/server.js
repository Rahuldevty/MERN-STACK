const http = require("http");
console.log(http);
const requesthandle = (req, res) => {
  console.log(req);
  console.log(res);
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Hello World this is rahul");
};
const server = http.createServer(requesthandle);
const PORT = 3000;
server.listen(PORT, () => {
  console.log(`The server is running on http://localhost:${PORT}`);
});
