require('dotenv').config();
const express = require('express');
const path = require('path');
const app = express();

// Middleware
app.use(express.json());
app.use(express.static('.'));

// Import blockchain service
try {
    const { BlockchainService } = require('./blockchain.js');
    const blockchainService = new BlockchainService();
    
    // API endpoint for balance
    app.get('/api/balance', async (req, res) => {
        try {
            console.log("í³¦ API balance request received");
            const balance = await blockchainService.getLiveBalance();
            res.json(balance);
        } catch (error) {
            console.error("API error:", error);
            res.status(500).json({ error: error.message });
        }
    });
    
    console.log("âœ… Blockchain service loaded successfully");
} catch (error) {
    console.error("âŒ Blockchain service failed to load:", error.message);
    
    // Fallback API endpoint
    app.get('/api/balance', (req, res) => {
        res.status(500).json({ error: "Blockchain service unavailable: " + error.message });
    });
}

// Serve the main dashboard
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'withdrawal-dashboard.html'));
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`íº€ LIVE Dashboard: http://localhost:${PORT}`);
    console.log("âœ… API endpoint: http://localhost:3000/api/balance");
    console.log("âœ… Server started successfully");
});
