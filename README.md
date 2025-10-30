# OneTap Vouchers 🎟️

**Cash-like, offline-first vouchers for aid, subsidies, or micro-grants built on Hedera**

A blockchain-powered voucher system that enables organizations to distribute digital vouchers that work offline, with instant on-chain redemption. Perfect for disaster relief, food assistance, subsidies, and micro-grants.

[![Hedera](https://img.shields.io/badge/Hedera-Testnet-purple)](https://hedera.com)
[![Solidity](https://img.shields.io/badge/Solidity-0.8.20-blue)](https://soliditylang.org/)
[![React](https://img.shields.io/badge/React-18.3-61DAFB)](https://reactjs.org/)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)

## 🌟 Features

- **✅ Offline-First**: Generate vouchers offline, distribute via QR codes or printed codes
- **✅ Instant Redemption**: Merchants redeem vouchers instantly on-chain with commit-reveal
- **✅ Fraud-Resistant**: Uses cryptographic commitments to prevent double-spending
- **✅ Low Cost**: Leverages Hedera's ~$0.0001 transaction fees
- **✅ Transparent**: All transactions visible on Hedera's public ledger
- **✅ No KYC Required**: Privacy-preserving for recipients
- **✅ Batch Management**: Create and manage multiple voucher campaigns
- **✅ QR Code Generation**: Auto-generate downloadable QR codes for distribution
- **✅ Real-time Analytics**: Track redemption rates and campaign performance

## 🎯 Why Hedera?

This project leverages Hedera's unique advantages:

- **[HCS & Mirror Nodes](https://hedera.com/learning/what-is-hedera-consensus-service-hcs)**: Low-cost, tamper-proof event logging
- **Proven Use Case**: [The Coupon Bureau uses HCS](https://hedera.com/blog/the-coupon-bureau-collaborates-with-hedera-for-fraud-proof-digital-coupons) for fraud-proof digital coupons
- **Fast Finality**: 3-5 second transaction finality
- **Predictable Fees**: ~$0.0001 per transaction
- **Carbon Negative**: Sustainable blockchain infrastructure

## 🚀 Quick Start

### Option 1: Automated Deployment (Recommended)

**Windows:**
```cmd
deploy.bat
```

**Linux/macOS/Git Bash:**
```bash
chmod +x deploy.sh
./deploy.sh
```

The script will:
- ✅ Install all dependencies
- ✅ Compile and deploy the smart contract
- ✅ Update configuration automatically
- ✅ Set up the frontend

### Option 2: Manual Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed step-by-step instructions.

## 📋 Prerequisites

- Node.js 18+
- MetaMask browser extension
- Hedera Testnet HBAR from [the faucet](https://portal.hedera.com/faucet/?network=testnet)

## 🎬 Usage

### 1. Create a Voucher Batch

1. Connect your wallet to the application
2. Click "Create New Batch"
3. Set:
   - Batch name and description
   - Face value per voucher (in HBAR)
   - Number of vouchers
   - Expiry date
   - Category (disaster relief, food assistance, etc.)
4. The system will:
   - Deploy the batch on-chain
   - Generate unique codes offline
   - Add code commitments to the blockchain
   - Fund the escrow with total value

### 2. Distribute Vouchers

1. Click "View" on your batch
2. Navigate to "QR Codes" tab
3. Download:
   - Individual QR codes
   - All QR codes at once
   - CSV file with all codes

**Distribution options:**
- Print QR codes on paper/cards
- Send codes via SMS/messaging
- Display codes in person
- Share redemption URLs

### 3. Redeem Vouchers

**For recipients/merchants:**

1. Visit the redemption page (or scan QR code)
2. Connect wallet
3. Enter:
   - Batch ID
   - Voucher code
4. Click "Redeem Voucher"
5. Confirm transaction
6. Receive HBAR instantly!

### 4. Monitor & Manage

- View real-time redemption statistics
- Track remaining funds in escrow
- Monitor batch status (active/completed/expired)
- Export data for reporting
- Withdraw unused funds after expiry

## 🏗️ Architecture

### Commit-Reveal Scheme

```
┌─────────────┐     ┌──────────────┐     ┌─────────────┐
│   Issuer    │────▶│  Blockchain  │◀────│  Merchant   │
└─────────────┘     └──────────────┘     └─────────────┘
      │                     │                    │
      │ 1. Generate codes   │                    │
      │    offline          │                    │
      │                     │                    │
      │ 2. Commit           │                    │
      │    keccak256(code)  │                    │
      │────────────────────▶│                    │
      │                     │                    │
      │ 3. Fund escrow      │                    │
      │────────────────────▶│                    │
      │                     │                    │
      │                     │ 4. Reveal code     │
      │                     │◀───────────────────│
      │                     │                    │
      │                     │ 5. Verify & pay    │
      │                     │───────────────────▶│
      └─────────────────────┴────────────────────┘
```

**Key Benefits:**
- Codes generated offline (no network required)
- Only hashes stored on-chain (privacy)
- Single-use enforcement (fraud prevention)
- Instant settlement (no intermediaries)

## 📁 Project Structure

```
OneTapVouchers/
├── contract/                 # Smart contracts
│   ├── contracts/
│   │   └── OneTapVouchers.sol
│   ├── scripts/
│   │   └── deploy.js
│   ├── hardhat.config.js
│   └── package.json
├── web/                      # Frontend application
│   ├── src/
│   │   ├── components/       # React components
│   │   ├── pages/            # Page components
│   │   ├── lib/              # Utilities & services
│   │   └── App.jsx
│   ├── package.json
│   └── vite.config.js
├── deploy.bat                # Windows deployment script
├── deploy.sh                 # Unix deployment script
├── DEPLOYMENT.md             # Detailed deployment guide
└── README.md                 # This file
```

## 🔐 Security

- **Commit-Reveal**: Prevents code prediction attacks
- **Single-Use**: Each code can only be redeemed once
- **Expiry Dates**: Automatic batch expiration
- **On-Chain Verification**: All redemptions verified on blockchain
- **Optional Allowlist**: Restrict redemption to approved merchants

**Security Notes:**
- Use 16+ character random codes (Base32 recommended)
- Store plaintext codes securely
- Never expose codes publicly before distribution
- For large deployments, consider Merkle tree approach

## 🌐 Network Configuration

**Hedera Testnet:**
- RPC URL: `https://testnet.hashio.io/api`
- Chain ID: `296`
- Explorer: `https://hashscan.io/testnet`
- Faucet: `https://portal.hedera.com/faucet/?network=testnet`

**Hedera Mainnet:**
- RPC URL: `https://mainnet.hashio.io/api`
- Chain ID: `295`
- Explorer: `https://hashscan.io/mainnet`

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| Missing Events | Set `VITE_DEPLOY_BLOCK=0` in `web/.env` |
| Faucet Limits | Wait and retry, or use alternative testnet accounts |
| Wrong Network | Ensure MetaMask is on Hedera Testnet (296) |
| Transaction Failures | Check sufficient HBAR for gas fees |
| Batch Not Loading | Verify contract address in `.env` |

See [DEPLOYMENT.md](DEPLOYMENT.md) for more troubleshooting tips.

## 📊 Use Cases

### Disaster Relief
- Distribute emergency funds rapidly
- No bank account needed
- Works with limited connectivity
- Trackable and transparent

### Food Assistance Programs
- Digital food vouchers
- Redeem at participating merchants
- Prevent fraud and resale
- Real-time program monitoring

### Government Subsidies
- Direct cash transfers
- Reduce administrative overhead
- Transparent fund distribution
- Privacy-preserving for recipients

### Educational Grants
- Scholarship distributions
- Supply purchase vouchers
- Automated expiry management
- Transparent fund tracking

## 🚧 Roadmap

- [x] Core smart contract implementation
- [x] Web-based management dashboard
- [x] QR code generation & distribution
- [x] Real-time redemption tracking
- [ ] Mobile app for offline redemption
- [ ] SMS-based voucher distribution
- [ ] Multi-currency support
- [ ] Merkle tree optimization for large batches
- [ ] Advanced analytics dashboard
- [ ] API for third-party integrations

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Hedera Hashgraph** for providing enterprise-grade DLT infrastructure
- **The Coupon Bureau** for pioneering voucher solutions on Hedera
- **OpenZeppelin** for smart contract best practices

## 📞 Support & Contact

- **Issues**: [GitHub Issues](https://github.com/yourusername/OneTapVouchers/issues)
- **Documentation**: [DEPLOYMENT.md](DEPLOYMENT.md)
- **Hedera Docs**: [docs.hedera.com](https://docs.hedera.com)
- **Discord**: [Hedera Discord](https://hedera.com/discord)

---

**Built with ❤️ on Hedera Hashgraph | Ready for Hackathon Submission 🏆**

*Making aid distribution transparent, efficient, and fraud-resistant through blockchain technology.*
