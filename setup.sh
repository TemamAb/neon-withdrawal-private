#!/bin/bash

echo "Setting up Neon Profit Engine Withdrawal Dashboard..."
echo

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "‚ùå Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "‚ùå npm is not installed. Please install npm first."
    exit 1
fi

echo "‚úÖ Node.js and npm are installed"

# Install dependencies
echo "Installing dependencies..."
npm install

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    cp .env.example .env
    echo "‚úÖ Created .env file. Please edit it with your actual API keys."
else
    echo "‚úÖ .env file already exists."
fi

echo
echo "Setup complete! Ìæâ"
echo
echo "Next steps:"
echo "1. Edit the .env file with your Alchemy API key"
echo "2. Run 'npm start' to launch the dashboard"
echo "3. Open your browser to http://localhost:3000"
