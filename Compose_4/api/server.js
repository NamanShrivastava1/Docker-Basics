const http = require("http");

http.createServer((req, res) => res.end("Hello from PRODUCTION")).listen(3000);
