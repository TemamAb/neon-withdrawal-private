const { ethers, defender } = require("hardhat");

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deploying contracts with the account:", deployer.address);

  // Deploy the Arbitrage Contract
  const FlashLoanArbitrage = await ethers.getContractFactory("FlashLoanArbitrage");
  const treasuryAddress = process.env.TREASURY_ADDRESS;
  const aaveProviderAddress = "0x2f39d218133AFaB8F2B819B1066c7E434Ad94E9e"; // Aave V3 Pool Addresses Provider

  const contract = await FlashLoanArbitrage.deploy(aaveProviderAddress, treasuryAddress);
  await contract.waitForDeployment();
  const contractAddress = await contract.getAddress();

  console.log("FlashLoanArbitrage deployed to:", contractAddress);

  // Proposal for OpenZeppelin Defender (for verification and upgradeability)
  await defender.proposeDeployment({
    name: "FlashLoanArbitrage",
    address: contractAddress,
    constructorArgs: [aaveProviderAddress, treasuryAddress],
  });
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
