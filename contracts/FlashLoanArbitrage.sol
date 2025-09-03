// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import {FlashLoanSimpleReceiverBase} from "@aave/core-v3/contracts/flashloan/base/FlashLoanSimpleReceiverBase.sol";
import {IPoolAddressesProvider} from "@aave/core-v3/contracts/interfaces/IPoolAddressesProvider.sol";
import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {SafeERC20} from "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";

contract FlashLoanArbitrage is FlashLoanSimpleReceiverBase {
    using SafeERC20 for IERC20;

    address public owner;
    address public treasury;
    uint16 public constant FEE_BPS = 9; // 0.09%

    event ArbitrageExecuted(address indexed asset, uint256 amount, uint256 profit);
    event ProfitWithdrawn(address indexed token, uint256 amount, address treasury);

    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner can call this function");
        _;
    }

    constructor(IPoolAddressesProvider provider, address _treasury)
        FlashLoanSimpleReceiverBase(provider)
    {
        owner = msg.sender;
        treasury = _treasury;
    }

    function executeOperation(
        address asset,
        uint256 amount,
        uint256 premium,
        address initiator,
        bytes calldata params
    ) external override returns (bool) {
        // 1. Decode the arbitrage path from the params
        (address[] memory path, bytes[] memory swapData) = abi.decode(params, (address[], bytes[]));

        // 2. Perform the arbitrage swaps (using external router)
        for (uint256 i = 0; i < swapData.length; i++) {
            (bool success, ) = path[i].call(swapData[i]);
            require(success, "Swap failed");
        }

        // 3. Calculate amounts and profit
        uint256 amountOwed = amount + premium;
        uint256 currentBalance = IERC20(asset).balanceOf(address(this));
        require(currentBalance >= amountOwed, "Profit less than owed");

        // 4. Approve Aave to pull the owed amount
        IERC20(asset).approve(address(POOL), amountOwed);

        // 5. Handle profit
        uint256 profit = currentBalance - amountOwed;
        if (profit > 0) {
            IERC20(asset).safeTransfer(treasury, profit);
            emit ArbitrageExecuted(asset, amount, profit);
        }

        return true;
    }

    function withdrawProfit(address asset) external onlyOwner {
        uint256 profit = IERC20(asset).balanceOf(address(this));
        require(profit > 0, "No profit to withdraw");
        IERC20(asset).safeTransfer(treasury, profit);
        emit ProfitWithdrawn(asset, profit, treasury);
    }

    function setTreasury(address _treasury) external onlyOwner {
        treasury = _treasury;
    }
}
