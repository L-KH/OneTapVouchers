const fs = require('fs');
const path = require('path');

// Path to compiled artifact
const artifactPath = path.join(__dirname, 'artifacts/contracts/OneTapVouchers.sol/OneTapVouchers.json');
// Path to web ABI file
const abiPath = path.join(__dirname, '../web/src/lib/abi/OneTapVouchers.json');

try {
  if (!fs.existsSync(artifactPath)) {
    console.log('❌ Artifact not found. Please compile the contract first with: npx hardhat compile');
    process.exit(1);
  }

  const artifact = JSON.parse(fs.readFileSync(artifactPath, 'utf8'));
  const abiOnly = { abi: artifact.abi };
  
  fs.writeFileSync(abiPath, JSON.stringify(abiOnly, null, 2));
  
  console.log('✅ ABI updated successfully!');
  console.log(`Copied ABI from: ${artifactPath}`);
  console.log(`To: ${abiPath}`);
  
} catch (error) {
  console.error('❌ Failed to update ABI:', error.message);
  process.exit(1);
}
