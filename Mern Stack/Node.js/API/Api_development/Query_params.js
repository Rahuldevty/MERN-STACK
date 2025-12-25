const http = require("http");
const url = require("url");
console.log(http);
const requesthandle = (req, res) => {
  const passedurl = url.parse(req.url, true);
  console.log(req.url);
  const queryparam = passedurl.query;
  console.log(queryparam);
  res.writeHead(404, { "Content-Type": "text/plain" });
  res.end("404 ERROR");
};
const server = http.createServer(requesthandle);
const PORT = 3000;
server.listen(PORT, () => {
  console.log(`The server is running on http://localhost:${PORT}`);
});
