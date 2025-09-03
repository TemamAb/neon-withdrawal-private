const { ethers } = require('hardhat');

async function main() {
  // Deploy StealthModule
  const StealthModule = await ethers.getContractFactory('StealthModule');
  const stealthModule = await StealthModule.deploy();
  await stealthModule.waitForDeployment();
  console.log('StealthModule deployed to:', await stealthModule.getAddress());
  
  // Existing FlashLoanArbitrage deployment logic here...
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
