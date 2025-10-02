// capture.js
const http = require('http');
const os = require('os');

const hostname = os.hostname();
const port = 4000;

const server = http.createServer((req, res) => {
  if (req.url === '/hostname') {
    res.writeHead(200, {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*', // <<< libera CORS
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    });

    if (req.method === 'OPTIONS') {
      res.writeHead(204);
      res.end();
      return;
    }

    res.end(JSON.stringify({ hostname, timestamp: new Date().toISOString() }));
  } else {
    res.writeHead(404, {
      'Access-Control-Allow-Origin': '*',
    });
    res.end('Not Found');
  }
});

server.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}/hostname`);
  console.log(`Hostname capturado: ${hostname}`);
});
