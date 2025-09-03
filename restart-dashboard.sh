#!/bin/bash
echo "í´„ Restarting Neon Dashboard on port 3000..."
cd ~/Desktop/neon/flash-loan-arbitrage-bot
# Kill any process on port 3000
netstat -ano | findstr :3000 | awk '{print $5}' | head -1 | xargs -I {} taskkill /PID {} /F 2>/dev/null
# Start server
npx serve -p 3000
