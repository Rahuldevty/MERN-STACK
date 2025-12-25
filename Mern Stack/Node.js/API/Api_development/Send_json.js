const http = require("http");
const url = require("url");
console.log(http);
const requesthandle = (req, res) => {
  const data = {
    id: 123,
    name: "Rahul Dev T Y",
    email: "rahuldevty@gmail.com",
  };
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(data));
};
const server = http.createServer(requesthandle);
const PORT = 3000;
server.listen(PORT, () => {
  console.log(`The server is running on http://localhost:${PORT}`);
});
