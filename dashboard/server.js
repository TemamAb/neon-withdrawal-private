const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

// Serve static files (dashboard.html)
app.use(express.static('.'));

// Live metrics endpoint
app.get('/api/live-metrics', require('./api/live-metrics'));

app.listen(port, () => {
  console.log(`Dashboard server running at http://localhost:${port}`);
});
