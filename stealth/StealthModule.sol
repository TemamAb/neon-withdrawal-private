// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

/**
 * @title StealthModule
 * @dev Generates deterministic stealth addresses for trade execution to break on-chain analysis.
 * Inspired by Tornado Cash and Aztec Protocol's privacy principles.
 */
contract StealthModule {
    // Registry of approved executors (our proxy contracts)
    mapping(address => bool) public isApprovedExecutor;

    event StealthAddressUsed(address indexed stealthAddress, address indexed executor);

    modifier onlyExecutor() {
        require(isApprovedExecutor[msg.sender], "Only executor");
        _;
    }

    function addExecutor(address _executor) external {
        isApprovedExecutor[_executor] = true;
    }

    /**
     * @dev Generates a stealth address for a given trade nonce.
     * @param nonce Unique identifier for the trade sequence.
     * @return stealthAddress The one-time use address for this trade.
     */
    function generateStealthAddress(bytes32 nonce, address executor) public pure returns (address stealthAddress) {
        bytes32 hash = keccak256(abi.encodePacked(nonce, executor));
        stealthAddress = address(uint160(uint256(hash)));
    }

    /**
     * @dev Executes a trade from a stealth address via an approved proxy.
     */
    function executeStealthTrade(
        bytes32 nonce,
        address target,
        bytes calldata data,
        uint256 value
    ) external onlyExecutor {
        address stealthAddress = generateStealthAddress(nonce, msg.sender);
        // Logic to perform the trade via the stealth address would be here
        // For example, a delegatecall to the target contract
        (bool success, ) = target.call{value: value}(data);
        require(success, "Stealth execution failed");

        emit StealthAddressUsed(stealthAddress, msg.sender);
    }
}
