#!/bin/bash

echo "��� Neon Profit Engine - Complete Setup Verification"
echo "=================================================="

# Check Node.js and npm
echo "1. Checking Node.js and npm..."
if command -v node >/dev/null 2>&1; then
    echo "   ✅ Node.js $(node -v)"
else
    echo "   ❌ Node.js not installed"
fi

if command -v npm >/dev/null 2>&1; then
    echo "   ✅ npm $(npm -v)"
else
    echo "   ❌ npm not installed"
fi

echo
echo "2. Checking project files..."
files=("withdrawal-dashboard.html" "blockchain.js" ".env" "package.json" "setup.sh")
for file in "${files[@]}"; do
    if [ -f "$file" ]; then
        echo "   ✅ $file"
    else
        echo "   ❌ $file - MISSING"
    fi
done

echo
echo "3. Checking dependencies..."
if [ -d "node_modules" ]; then
    echo "   ✅ node_modules directory exists"
    # Check specific packages
    if [ -d "node_modules/ethers" ]; then
        echo "   ✅ ethers.js installed"
    else
        echo "   ❌ ethers.js not installed"
    fi
    if [ -d "node_modules/dotenv" ]; then
        echo "   ✅ dotenv installed"
    else
        echo "   ❌ dotenv not installed"
    fi
else
    echo "   ❌ node_modules directory not found"
fi

echo
echo "4. Checking environment configuration..."
if [ -f ".env" ]; then
    echo "   ✅ .env file exists"
    if grep -q "ALCHEMY_MAINNET_URL" .env; then
        echo "   ✅ ALCHEMY_MAINNET_URL found"
    else
        echo "   ⚠️  ALCHEMY_MAINNET_URL not configured"
    fi
    if grep -q "TREASURY_CONTRACT_ADDRESS" .env; then
        echo "   ✅ TREASURY_CONTRACT_ADDRESS found"
    else
        echo "   ⚠️  TREASURY_CONTRACT_ADDRESS not configured"
    fi
else
    echo "   ❌ .env file not found"
fi

echo
echo "5. Checking server status..."
if curl -s http://localhost:3000 >/dev/null 2>&1; then
    echo "   ✅ Server is running on port 3000"
else
    echo "   ❌ Server not running on port 3000"
fi

echo
echo "6. Generating checksum..."
checksum=$(find . -name "*.html" -o -name "*.js" -o -name "*.json" -o -name "*.sh" | xargs sha256sum 2>/dev/null | sha256sum | cut -d' ' -f1)
echo "   ��� Project Checksum: $checksum"

echo
echo "=================================================="
echo "VERIFICATION COMPLETE"
echo "=================================================="

if [ -f ".env" ] && [ -d "node_modules" ] && [ -f "withdrawal-dashboard.html" ]; then
    echo "✅ Setup appears to be complete!"
    echo "��� Run: npm start"
    echo "��� Open: http://localhost:3000"
else
    echo "❌ Setup incomplete. Please run:"
    echo "   npm install"
    echo "   cp .env.example .env"
    echo "   # Edit .env with your API keys"
    echo "   npm start"
fi
