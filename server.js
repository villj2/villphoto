const http = require('node:http');

const PORT = process.env.PORT || 3000;
// 127.0.0.1 = only reachable from this computer; the Dockerfile sets 0.0.0.0 for hosting
const HOST = process.env.HOST || '127.0.0.1';

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('hello goat lol');
});

server.listen(PORT, HOST, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
