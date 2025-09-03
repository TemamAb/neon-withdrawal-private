cat > server.js << 'EOL'
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { getLiveBalance } = require('./blockchain.js');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// API endpoint to get balance
app.get('/api/balance', async (req, res) => {
  try {
    const balanceInfo = await getLiveBalance();
    res.json(balanceInfo);
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
EOL