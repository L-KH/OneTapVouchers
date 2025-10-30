const { ethers } = require("hardhat");

async function main() {
  console.log("Deploying OneTapVouchers contract to Hedera Testnet...");
  
  // Get the deployer account
  const [deployer] = await ethers.getSigners();
  console.log("Deploying with account:", deployer.address);
  
  // Get account balance
  const balance = await ethers.provider.getBalance(deployer.address);
  console.log("Account balance:", ethers.formatEther(balance), "HBAR");
  
  // Deploy the contract
  const OneTapVouchers = await ethers.getContractFactory("OneTapVouchers");
  const contract = await OneTapVouchers.deploy();
  await contract.waitForDeployment();
  
  const contractAddress = await contract.getAddress();
  const deploymentBlock = await ethers.provider.getBlockNumber();
  
  console.log("\n🎉 Contract deployed successfully!");
  console.log("Contract address:", contractAddress);
  console.log("Deployment block:", deploymentBlock);
  console.log("Transaction hash:", contract.deploymentTransaction().hash);
  
  console.log("\n📋 Next steps:");
  console.log("1. Copy the contract address above");
  console.log("2. Set VITE_CONTRACT_ADDRESS in web/.env");
  console.log("3. Set VITE_DEPLOY_BLOCK in web/.env");
  console.log("4. Run the frontend with: cd ../web && npm run dev");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
