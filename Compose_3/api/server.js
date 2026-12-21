const http = require("http");

http.createServer((req, res) => res.end("Hello from my API, Hello Again")).listen(3000);
