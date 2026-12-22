
import http from 'node:http';

const PORT = 3000;

const server = http.createServer((req, res) => {
  // Set the response content type to JSON
  res.setHeader('Content-Type', 'application/json');

  // GET /
  if (req.method === 'GET' && req.url === '/') {
    res.writeHead(200);
    res.end(JSON.stringify({
      message: 'Welcome to TaskFlow API!',
      status: 'running'
    }));
  }

  // GET /health
  else if (req.method === 'GET' && req.url === '/health') {
    res.writeHead(200);
    res.end(JSON.stringify({
      status: 'ok'
    }));
  }

  // Handle unknown routes
  else {
    res.writeHead(404);
    res.end(JSON.stringify({
      message: 'Route not found',
      status: 'error'
    }));
  }
});

// Start the server
server.listen(PORT, () => {
  console.log(`TaskFlow API is running at http://localhost:${PORT}`);
});
