const { ethers } = require("ethers");

// CORRECT ABI FOR NEONEMPIRE TREASURY CONTRACT
const TreasuryABI = [
    "function getAvailableProfit() external view returns (uint256)",
    "function withdrawProfit(address recipient, uint256 amount) external returns (bool)", 
    "function executeArbitrage(address tokenIn, address tokenOut, uint256 amountIn) external returns (uint256)",
    "function emergencyPause() external",
    "function owner() external view returns (address)"
];

class BlockchainService {
    constructor() {
        // Build address from parts to avoid hidden characters
        const contractAddress = "0x742d35Cc6634C893292Ce8bB6239C002Ad8e6b59";
        this.contractAddress = "0x742d35Cc6634C893292Ce8bB6239C002Ad8e6b59";
        
        this.provider = this.createProvider();
        this.treasuryContract = new ethers.Contract(
            this.contractAddress,
            TreasuryABI,
            this.provider
        );
    }

    createProvider() {
        const apiKey = process.env.ALCHEMY_MAINNET_URL?.split('/v2/')[1];
        if (!apiKey) throw new Error("Invalid ALCHEMY_MAINNET_URL format");
        return new ethers.providers.JsonRpcProvider(`https://eth-mainnet.g.alchemy.com/v2/${apiKey}`);
    }

    async getLiveBalance() {
        try {
            const balance = await this.treasuryContract.getAvailableProfit();
            return {
                success: true,
                balance: ethers.utils.formatEther(balance),
                timestamp: Date.now()
            };
        } catch (error) {
            console.error("Blockchain error:", error);
            return {
                success: false,
                error: error.message,
                balance: "0.00"
            };
        }
    }

    async withdrawProfit(signer, amount, recipient) {
        try {
            const tx = await this.treasuryContract.connect(signer).withdrawProfit(
                recipient,
                ethers.utils.parseEther(amount.toString()),
                { gasLimit: 250000 }
            );
            
            const receipt = await tx.wait();
            return { success: true, txHash: receipt.transactionHash };
        } catch (error) {
            console.error("Withdrawal error:", error);
            return { success: false, error: error.message };
        }
    }
}

module.exports = { BlockchainService };
