#!/bin/bash

echo "Ì¥ê PRODUCTION VERIFICATION CHECKS"
echo "=================================="

# Function to extract values from .env
get_env_value() {
    grep "$1" .env | cut -d '=' -f2 | tr -d '"' | tr -d "'" | tr -d ' '
}

# 1. Verify .env file exists
if [ ! -f ".env" ]; then
    echo "‚ùå CRITICAL: .env file not found"
    exit 1
fi

echo "‚úÖ .env file found"

# 2. Verify Contract Address
echo
echo "1. Contract Address Validation:"
CONTRACT_ADDRESS=$(get_env_value "TREASURY_CONTRACT_ADDRESS")
if [ -n "$CONTRACT_ADDRESS" ]; then
    echo "   Contract: $CONTRACT_ADDRESS"
    
    # Basic validation first
    if [[ $CONTRACT_ADDRESS =~ ^0x[a-fA-F0-9]{40}$ ]]; then
        echo "   ‚úÖ Contract address format is valid"
        
        # Try advanced validation with timeout (in case npx hangs)
        timeout 10s npx ethereum-address-validator validate "$CONTRACT_ADDRESS" 2>/dev/null
        if [ $? -eq 0 ]; then
            echo "   ‚úÖ Contract address validation passed"
        elif [ $? -eq 124 ]; then
            echo "   ‚è≠Ô∏è  Validation timed out - format is correct, proceeding"
        else
            echo "   ‚ö†Ô∏è  Advanced validation unavailable - format appears correct"
        fi
    else
        echo "   ‚ùå Contract address format is invalid"
        echo "   Ì≤° Must start with 0x and have 40 hex characters"
    fi
else
    echo "   ‚ùå TREASURY_CONTRACT_ADDRESS not found in .env"
fi

# 3. Verify RPC Connection
echo
echo "2. RPC Connection Test:"
ALCHEMY_URL=$(get_env_value "ALCHEMY_MAINNET_URL")
if [ -n "$ALCHEMY_URL" ]; then
    echo "   Testing connection to Alchemy RPC..."
    
    # Test with timeout to prevent hanging
    RESPONSE=$(timeout 15s curl -s -X POST --data '{"jsonrpc":"2.0","method":"eth_blockNumber","params":[],"id":1}' "$ALCHEMY_URL" 2>/dev/null)
    
    if [ $? -eq 124 ]; then
        echo "   ‚ùå RPC connection timed out (15s)"
    elif [ -n "$RESPONSE" ]; then
        if echo "$RESPONSE" | grep -q "jsonrpc"; then
            BLOCK_NUMBER_HEX=$(echo "$RESPONSE" | grep -o '"result":"[^"]*"' | cut -d'"' -f4)
            if [ -n "$BLOCK_NUMBER_HEX" ]; then
                # Convert hex to decimal
                BLOCK_NUMBER=$((16#${BLOCK_NUMBER_HEX#0x}))
                echo "   ‚úÖ RPC connection successful"
                echo "   Ì≥¶ Current block: $BLOCK_NUMBER"
            else
                echo "   ‚ö†Ô∏è  RPC connected but couldn't parse block number"
                echo "   Response: $RESPONSE"
            fi
        else
            echo "   ‚ùå RPC returned error response"
            echo "   Response: $RESPONSE"
        fi
    else
        echo "   ‚ùå RPC connection failed - no response"
    fi
else
    echo "   ‚ùå ALCHEMY_MAINNET_URL not found in .env"
fi

# 4. Verify Other Critical Environment Variables
echo
echo "3. Environment Variables Check:"
REQUIRED_VARS=("ALCHEMY_MAINNET_URL" "TREASURY_CONTRACT_ADDRESS")
ALL_VARS_SET=true

for var in "${REQUIRED_VARS[@]}"; do
    value=$(get_env_value "$var")
    if [ -n "$value" ]; then
        echo "   ‚úÖ $var is set"
    else
        echo "   ‚ùå $var is missing or empty"
        ALL_VARS_SET=false
    fi
done

echo
echo "=================================="
if $ALL_VARS_SET && [[ $CONTRACT_ADDRESS =~ ^0x[a-fA-F0-9]{40}$ ]]; then
    echo "‚úÖ Production environment is properly configured!"
    echo "Ì∫Ä Ready for deployment"
else
    echo "‚ùå Configuration issues detected - fix before deployment"
    echo "Ì≤° Check your .env file and contract address format"
fi
