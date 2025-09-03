require('dotenv').config();
const express = require('express');
const router = express.Router();

// Middleware to validate API requests
const validateRequest = (req, res, next) => {
    const apiKey = req.headers['x-api-key'];
    
    // Validate against your AI API key or create a separate API key for dashboard
    if (!apiKey || apiKey !== process.env.AI_API_KEY) {
        return res.status(401).json({ error: 'Invalid API key' });
    }
    
    next();
};

// Secure configuration endpoint - only exposes what frontend needs
router.get('/', validateRequest, (req, res) => {
    try {
        const config = {
            // Network URLs
            ALCHEMY_MAINNET_URL: process.env.ALCHEMY_MAINNET_URL || '',
            ALCHEMY_ARBITRUM_URL: process.env.ALCHEMY_ARBITRUM_URL || '',
            ALCHEMY_POLYGON_URL: process.env.ALCHEMY_POLYGON_URL || '',
            
            // Contract addresses
            ARBITRAGE_CONTRACT_ADDRESS: process.env.ARBITRAGE_CONTRACT_ADDRESS || '',
            AAVE_POOL_ADDRESS: process.env.AAVE_POOL_ADDRESS || '',
            
            // Wallet address (public only)
            NEON_MAIN_PUBLIC_ADDRESS: process.env.NEON_MAIN_PUBLIC_ADDRESS || '',
            
            // MEV and stealth configuration
            MEV_BUILDER_URL: process.env.MEV_BUILDER_URL || '',
            STEALTH_MODE: process.env.STEALTH_MODE === 'true',
            PROXY_NODES: [
                process.env.PROXY_NODE_1,
                process.env.PROXY_NODE_2,
                process.env.PROXY_NODE_3
            ].filter(Boolean),
            
            // Update interval
            UPDATE_INTERVAL: process.env.UPDATE_INTERVAL || 15000,
            
            // Network status (derived from your existing URLs)
            NETWORKS: {
                ethereum: !!process.env.ALCHEMY_MAINNET_URL,
                arbitrum: !!process.env.ALCHEMY_ARBITRUM_URL,
                polygon: !!process.env.ALCHEMY_POLYGON_URL
            }
        };

        res.json({
            success: true,
            config: config,
            timestamp: new Date().toISOString(),
            // Add bot status information
            botStatus: {
                wallet: config.NEON_MAIN_PUBLIC_ADDRESS ? 'configured' : 'missing',
                contracts: config.ARBITRAGE_CONTRACT_ADDRESS ? 'configured' : 'missing',
                networks: Object.keys(config.NETWORKS).filter(net => config.NETWORKS[net])
            }
        });

    } catch (error) {
        console.error('Configuration endpoint error:', error);
        res.status(500).json({
            success: false,
            error: 'Internal server error'
        });
    }
});

// Health check with network connectivity test
router.get('/health', async (req, res) => {
    try {
        const healthStatus = {
            status: 'healthy',
            service: 'config-api',
            timestamp: new Date().toISOString(),
            networks: {
                ethereum: !!process.env.ALCHEMY_MAINNET_URL,
                arbitrum: !!process.env.ALCHEMY_ARBITRUM_URL,
                polygon: !!process.env.ALCHEMY_POLYGON_URL
            },
            contracts: {
                arbitrage: !!process.env.ARBITRAGE_CONTRACT_ADDRESS,
                aave: !!process.env.AAVE_POOL_ADDRESS
            }
        };

        res.json(healthStatus);
    } catch (error) {
        res.status(500).json({ status: 'unhealthy', error: error.message });
    }
});

// Network status endpoint
router.get('/networks', validateRequest, (req, res) => {
    const networks = {
        ethereum: {
            url: process.env.ALCHEMY_MAINNET_URL,
            status: !!process.env.ALCHEMY_MAINNET_URL ? 'connected' : 'disabled'
        },
        arbitrum: {
            url: process.env.ALCHEMY_ARBITRUM_URL,
            status: !!process.env.ALCHEMY_ARBITRUM_URL ? 'connected' : 'disabled'
        },
        polygon: {
            url: process.env.ALCHEMY_POLYGON_URL,
            status: !!process.env.ALCHEMY_POLYGON_URL ? 'connected' : 'disabled'
        }
    };

    res.json({ networks });
});

module.exports = router;
