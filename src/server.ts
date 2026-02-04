import http from "http";
import fs from "fs";

const PORT = 3000;

const htmlContent = fs.readFileSync(__dirname + "/../public/index.html");

const server = http.createServer((req, res) => {
  // API endpoint để lấy thời gian
  if (req.url === "/api/time" && req.method === "GET") {
    res.writeHead(200, {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
    });
    res.end(
      JSON.stringify({
        time: new Date().toLocaleTimeString("vi-VN"),
      }),
    );
    return;
  }

  if (req.url === "/" || req.url === "/index.html") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(htmlContent);
    return;
  }
  res.writeHead(404, { "Content-Type": "text/plain" });
  res.end("Not Found");
});

server.listen(PORT, () => {
  console.log(`Server: http://localhost:${PORT}`);
});
