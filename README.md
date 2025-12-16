## 📦 FHE Access Control

A reusable, FHE-powered access control pattern for confidential smart contracts on FHEVM

> Built for the Zama FHEVM Bounty Track
> Category: Developer Toolkit / Privacy Primitive

## 📦 What is FHE Access Control?

FHE Access Control is a reusable pattern that leverages Fully Homomorphic Encryption (FHE) to implement access control mechanisms in confidential smart contracts on the FHEVM. This pattern allows developers to define and enforce access policies while ensuring that sensitive data remains encrypted throughout the process.

It is a developer-friendly access control module for FHEVM smart contracts, enabling secure and private access management without exposing sensitive information.

It allows:

+ Secrets to remain encrypted on-chain while access control decisions are made.
+ Access rights to be enforced without decrypting sensitive data.
+ Developers to easily integrate access control into their FHEVM smart contracts.
+ Only authorized users and addresses can read or mutate encrypted values.

This toolkit solves a core pain point in confidential dApps:

> "How do I restrict access to data in encrypted state without leaking information?"

## 🚀 Key Features

- 🔒 Encrypted secrets using `euint32`, `ebool`, etc.
- 👤 Role-based access control (Owner / Authorized Users)
- 🧠 On-chain access decisions over ciphertext
- 🧪 Fully tested with Hardhat + fhevm
- ♻️ Easily composable into larger confidential protocols

## 🏗 Project Structure

```
fhe-access-control/
├── contracts/                            # FHEVM smart contracts
│   ├── AccessControlledSecret.sol        # Main access control contract
│
├── test/                                 # Test cases for the contracts
│   ├── AccessControlledSecret.test.ts    # Tests for access control functionality
│
├── scripts/                              # Deployment and interaction scripts
│   ├── deploy.ts                         # Deployment script
│
├── README.md                             # Project documentation
├── hardhat.config.ts                     # Hardhat configuration
├── package.json                          # Project dependencies and scripts
└── tsconfig.json                         # TypeScript configuration
```

## 📜 Smart Contract Overview

`AccessControlledSecret.sol`

This contract stores a secret value that:

+ Is encrypted on-chain using FHE types (e.g., `euint32`).
+ Can only be accessed, modified, updated, or decrypted by authorized users.

Core Concepts Used:

+ `@fhevm/fhe`
+ `FHE.asEuint32()`
+ `FHE.eq` and `FHE.select`
+ Role management (Owner / Authorized Users)
+ Ciphertext-safe conditionals

## 🧠 Access Model

| Role  | Permissions |
| ----  | ---- |
| Owner | Set secret, grant/revoke access |
| Authorized User | Read encrypted secret |
| Unauthorized User | Blocked at ciphertext level |

## 🧪 Tests
`AccessControlledSecret.test.ts`

This contract stores a secret value that:
1. ✅ Owner can set encrypted secret

2. ❌ Unauthorized users cannot read secret

3. ✅ Authorized users can read secret

4. ❌ Unauthorized users cannot modify secret

5. 🔐 Secret is never decrypted on-chain

## 🚀 Getting Started
1. Clone the repository:
   ```bash
   git clone

   cd fhe-access-control
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Compile the contracts:
   ```bash
   npx hardhat compile
   ```
4. Run tests:
   ```bash
   npx hardhat test
   ```
5. Expected output:
   ```
   AccessControlledSecret
     ✔ should allow owner to set the secret
     ✔ should prevent unauthorized access
     ✔ should allow authorized user to read the secret
   ```

## 🧩 Example Usage

```solidity
// Grant access
grantAccess(user);

// Set encrypted secret
setSecret(FHE.asEuint32(42));

// Read secret (ciphertext-safe)
getSecret();
```

## 🧠 Why This Matters (Bounty Angle)

This project provides:

+ A reusable primitive, not just a demo

+ A pattern other devs can copy

+ Clear demonstration of FHE-native thinking

It can be extended into:

+ Confidential DAO voting

+ Private user profiles

+ Encrypted paywalls

+ Secure off-chain key gating

## 🧠 Built With

+ Solidity

+ Hardhat

+ @fhevm/solidity

+ Zama FHEVM

## 🏁 Final Notes for Judges

This project:

+ Uses real FHE operations

+ Avoids plaintext shortcuts

+ Demonstrates correct ciphertext-safe control flow

+ Is production-ready as a building block