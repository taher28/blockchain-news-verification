// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract UserVerifier {
    // This event logs WHO verified WHAT article, and WHEN.
    event UserVerified(
        address indexed verifier,
        string articleId,
        uint256 timestamp
    );

    // No onlyOwner modifier! Anyone can call this and pay gas.
    function logVerification(string memory articleId) public {
        emit UserVerified(msg.sender, articleId, block.timestamp);
    }
}