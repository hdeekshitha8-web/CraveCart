const http = require("http");

const server = http.createServer(function (req, res) {
  /* console.log("Request Method:", req.method);

  console.log("Requested URL:", req.url);

  res.write("Request received successfully") */

  res.write("Welcome to Node.js");

  res.end();
});

server.listen(3000);

console.log("Server running on port 3000");
