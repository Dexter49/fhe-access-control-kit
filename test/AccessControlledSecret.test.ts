import { expect } from "chai";
import { ethers } from "hardhat";
import { AccessControlledSecret } from "../types";

/**
 * @title Access Control with FHE
 * @notice Demonstrates permanent and transient ciphertext access control
 *
 * chapter: access-control
 */
describe("AccessControlledSecret", function () {
  let contract: AccessControlledSecret;
  let owner: any;
  let alice: any;
  let bob: any;
  let fhevm: any; // Change this variable name

  beforeEach(async function () {
    [owner, alice, bob] = await ethers.getSigners();

    // Initialize FHEVM - IMPORTANT
    // You might need to import and initialize it differently
    const { createInstance } = await import("@fhevm/fhevmjs");
    fhevm = await createInstance();

    const Factory = await ethers.getContractFactory("AccessControlledSecret");
    contract = (await Factory.connect(owner).deploy()) as AccessControlledSecret;
    await contract.waitForDeployment();
  });

  /**
   * @notice Owner can store an encrypted secret
   * @dev FHE.allowThis is required for the contract to manipulate ciphertexts
   */
  it("allows owner to set an encrypted secret", async function () {
    const encrypted = await fhevm.encrypt32(1337);

    await expect(contract.connect(owner).setSecret(encrypted)).to.not.be.reverted;
  });

  /**
   * @notice Non-owners cannot set secrets
   * @dev Demonstrates basic access control
   */
  it("reverts when non-owner sets secret", async function () {
    const encrypted = await fhevm.encrypt32(42);

    await expect(contract.connect(alice).setSecret(encrypted)).to.be.revertedWith("Not owner");
  });

  /**
   * @notice Permanent access allows repeated decryption
   * @dev Uses FHE.allow
   */
  it("grants permanent access to a user", async function () {
    const encrypted = await fhevm.encrypt32(9001);
    await contract.connect(owner).setSecret(encrypted);

    await contract.connect(owner).grantAccess(alice.address);

    const handle = await contract.connect(alice).getSecret();
    const decrypted = await fhevm.decrypt32(handle);

    expect(decrypted).to.equal(9001);
  });

  /**
   * @notice Transient access only lasts for one transaction
   * @dev Uses FHE.allowTransient
   */
  it("grants transient access for one transaction only", async function () {
    const encrypted = await fhevm.encrypt32(1234);
    await contract.connect(owner).setSecret(encrypted);

    await contract.connect(owner).grantTransientAccess(bob.address);

    // First access succeeds
    const handle = await contract.connect(bob).getSecret();
    const decrypted = await fhevm.decrypt32(handle);
    expect(decrypted).to.equal(1234);

    // Second access should fail (permission expired)
    await expect(fhevm.decrypt32(handle)).to.be.reverted;
  });

  /**
   * @notice Missing allowThis is a common anti-pattern
   * @dev This test documents why allowThis is mandatory
   */
  it("fails if ciphertext permissions are missing (anti-pattern)", async function () {
    const Factory = await ethers.getContractFactory("AccessControlledSecret");
    const bad = (await Factory.connect(owner).deploy()) as AccessControlledSecret;
    await bad.waitForDeployment();

    const encrypted = await fhevm.encrypt32(777);

    // Simulate missing FHE.allowThis by not calling setSecret
    await expect(bad.connect(owner).grantAccess(alice.address)).to.be.reverted;
  });
});
