require("dotenv").config();
const { ethers } = require("hardhat");

async function main() {
  const PRIVATE_KEY = process.env.NEON_MAIN_PRIVATE_KEY;
  const TREASURY_ADDRESS = process.env.ARBITRAGE_CONTRACT_ADDRESS;
  const RECIPIENT_ADDRESS = process.env.NEON_MAIN_PUBLIC_ADDRESS;
  const ALCHEMY_URL = process.env.ALCHEMY_MAINNET_URL;

  console.log(" SIMULATION MODE - NO REAL TRANSACTION");
  console.log(`Treasury Address: ${TREASURY_ADDRESS}`);
  console.log(`Withdraw to: ${RECIPIENT_ADDRESS}`);
  console.log("✅ Simulation completed. No funds moved.");
}

main().catch(console.error);
