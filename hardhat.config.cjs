require("dotenv").config();
require("dotenv").config();
require("@nomiclabs/hardhat-ethers");
require("dotenv").config();

module.exports = {
  solidity: "0.8.19",
  networks: {
    mainnet: {
      url: process.env.ALCHEMY_MAINNET_URL,
      accounts: [process.env.NEON_MAIN_PRIVATE_KEY]
    }
  }
};
