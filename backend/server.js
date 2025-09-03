require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const configRouter = require('./config/configEndpoint');

const app = express();
const PORT = process.env.PORT || 3001;

// Security middleware
app.use(helmet({
    contentSecurityPolicy: false // Adjust based on your needs
}));

app.use(cors({
    origin: ['http://localhost:3000', 'http://127.0.0.1:5500', 'http://localhost:8000'],
    credentials: true
}));

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/config', configRouter);

// Additional health endpoint
app.get('/health', (req, res) => {
    res.json({ 
        status: 'ok', 
        service: 'neon-wealth-engine-api',
        version: '1.0.0'
    });
});

// Serve dashboard static files
app.use(express.static('../dashboard'));

// Error handling
app.use((err, req, res, next) => {
    console.error('Server error:', err);
    res.status(500).json({ error: 'Internal server error' });
});

// 404 handler
app.use('*', (req, res) => {
    res.status(404).json({ error: 'Endpoint not found' });
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
    console.log(`
Ì∫Ä Neon Wealth Engine API Server
Ì≥ç Port: ${PORT}
Ì≥ä Dashboard: http://localhost:${PORT}
Ì¥ß API Health: http://localhost:${PORT}/health
Ì¥ê Config API: http://localhost:${PORT}/api/config/health

Ì≥° Network Status:
   Ethereum: ${process.env.ALCHEMY_MAINNET_URL ? '‚úÖ Connected' : '‚ùå Disabled'}
   Arbitrum: ${process.env.ALCHEMY_ARBITRUM_URL ? '‚úÖ Connected' : '‚ùå Disabled'}
   Polygon:  ${process.env.ALCHEMY_POLYGON_URL ? '‚úÖ Connected' : '‚ùå Disabled'}

Ì≤º Wallet: ${process.env.NEON_MAIN_PUBLIC_ADDRESS || '‚ùå Not configured'}
    `);
});
