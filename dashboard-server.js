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
            console.log("Ì≥¶ API balance request received");
            const balance = await blockchainService.getLiveBalance();
            res.json(balance);
        } catch (error) {
            console.error("API error:", error);
            res.status(500).json({ error: error.message });
        }
    });
    
    console.log("‚úÖ Blockchain service loaded successfully");
} catch (error) {
    console.error("‚ùå Blockchain service failed to load:", error.message);
    
    // Fallback API endpoint
    app.get('/api/balance', (req, res) => {
        res.status(500).json({ error: "Blockchain service unavailable: " + error.message });
    });
}

// Serve the main dashboard
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'withdrawal-dashboard.html'));
});

const PORT = 4000;
app.listen(PORT, () => {
    console.log(`Ì∫Ä LIVE Dashboard: http://localhost:${PORT}`);
    console.log("‚úÖ API endpoint: http://localhost:4000/api/balance");
    console.log("‚úÖ Server started successfully");
});

// ========================
// Ì¥í ENCRYPTED CONFIG LOADER
// ========================
const CryptoJS = require("crypto-js");
const fs = require("fs");

function loadEncryptedConfig() {
  try {
    const encrypted = fs.readFileSync("config.encrypted", "utf8");
    // Use environment variable or fallback (for development)
    const secretKey = process.env.SECRET_KEY || "TEMPORARY_KEY";
    const decrypted = CryptoJS.AES.decrypt(encrypted, secretKey);
    const config = JSON.parse(decrypted.toString(CryptoJS.enc.Utf8));
    
    // Set environment variables
    process.env.ALCHEMY_MAINNET_URL = config.ALCHEMY_MAINNET_URL;
    process.env.TREASURY_CONTRACT_ADDRESS = config.TREASURY_CONTRACT_ADDRESS;
    
    console.log("‚úÖ Config decrypted successfully");
  } catch (error) {
    console.log("‚ùå Config decryption failed:", error.message);
    console.log("‚ö†Ô∏è  Using fallback environment variables");
  }
}

// Load config before server starts
loadEncryptedConfig();
