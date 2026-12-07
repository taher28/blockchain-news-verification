const hre = require("hardhat");
const fs = require("fs");
const path = require("path");

async function main() {
  const [deployer] = await hre.ethers.getSigners();
  console.log("Deploying with account:", deployer.address);

  // 1. Deploy ChainVerify
  const ChainVerify = await hre.ethers.getContractFactory("ChainVerify");
  const contract = await ChainVerify.deploy();
  await contract.waitForDeployment();
  const address = await contract.getAddress();
  console.log("ChainVerify deployed to:", address);

  // 2. Deploy UserVerifier
  const UserVerifier = await hre.ethers.getContractFactory("UserVerifier");
  const userVerifier = await UserVerifier.deploy();
  await userVerifier.waitForDeployment();
  const userVerifierAddress = await userVerifier.getAddress();
  console.log("UserVerifier deployed to:", userVerifierAddress);

  // 3. Save addresses to frontend
  const frontendDir = path.join(__dirname, "..", "..", "frontend", "src");
  fs.mkdirSync(frontendDir, { recursive: true });
  fs.writeFileSync(
    path.join(frontendDir, "contract-address.json"),
    JSON.stringify({ ChainVerify: address, UserVerifier: userVerifierAddress }, null, 2)
  );
  console.log("Saved addresses to frontend/src/contract-address.json");

  // 4. Save ABIs to frontend
  const chainVerifyArtifact = await hre.artifacts.readArtifact("ChainVerify");
  fs.writeFileSync(
    path.join(frontendDir, "ChainVerifyABI.json"),
    JSON.stringify(chainVerifyArtifact.abi, null, 2)
  );

  const userVerifierArtifact = await hre.artifacts.readArtifact("UserVerifier");
  fs.writeFileSync(
    path.join(frontendDir, "UserVerifierABI.json"),
    JSON.stringify(userVerifierArtifact.abi, null, 2)
  );
  console.log("Saved ABIs to frontend/src/");
}

main()
  .then(() => process.exit(0))
  .catch((err) => { console.error(err); process.exit(1); });