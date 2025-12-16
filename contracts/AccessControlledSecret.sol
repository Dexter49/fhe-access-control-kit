// SPDX-License-Identifier: BSD-3-Clause-Clear
pragma solidity ^0.8.24;

import "@fhevm/solidity/lib/FHE.sol";

/**
 * @title AccessControlledSecret
 * @notice Demonstrates FHE-based access control using FHE.allow and FHE.allowTransient
 *
 * chapter: access-control
 */
contract AccessControlledSecret {
    address public owner;
    euint32 private secret;

    constructor() {
        owner = msg.sender;
    }

    function setSecret(euint32 encryptedSecret) external {
        require(msg.sender == owner, "Not owner");

        secret = encryptedSecret;
        FHE.allowThis(secret);
    }

    function grantAccess(address user) external {
        require(msg.sender == owner, "Not owner");
        FHE.allow(secret, user);
    }

    function grantTransientAccess(address user) external {
        require(msg.sender == owner, "Not owner");
        FHE.allowTransient(secret, user);
    }

    function getSecret() external view returns (euint32) {
        return secret;
    }
}
