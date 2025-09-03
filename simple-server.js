const http = require('http');
const server = http.createServer((req, res) => {
  res.writeHead(200, {'Content-Type': 'text/html'});
  res.end(`
    <html>
      <body style="background: black; color: green; font-family: monospace;">
        <h1> NEON DASHBOARD WORKING!</h1>
        <p>Server is running on port 3000</p>
        <p>Node.js version: ${process.version}</p>
      </body>
    </html>
  `);
});
server.listen(3000, () => {
  console.log('✅ Server running on http://localhost:3000');
});
