# 🚀 ProofVault - Getting Started Guide

## ✅ What's Been Completed

Your ProofVault project is now **fully built and ready to run**! Here's what was implemented:

### Components Created
- ✅ **WalletConnect.jsx** - MetaMask wallet connection with network switching
- ✅ **CreateForm.jsx** - Beautiful form to create commitments with categories
- ✅ **CommitmentCard.jsx** - Display commitment with claim functionality
- ✅ **CountdownTimer.jsx** - Real-time countdown timer display

### Pages Built
- ✅ **Home Page** (`/`) - Hero, features, and navigation
- ✅ **Create Page** (`/create`) - Commitment creation interface
- ✅ **Vault Page** (`/vault`) - Dashboard with filtering and claiming

### Utilities & Config
- ✅ **ethers.js** - Web3 utilities for contract interaction
- ✅ **constants.js** - App configuration and categories
- ✅ **ProofVaultABI.js** - Smart contract ABI
- ✅ **contractConfig.js** - Contract address & config
- ✅ **jsconfig.json** - Path aliases setup

### Styling
- ✅ **globals.css** - Dark theme with Tailwind CSS
- ✅ **layout.tsx** - Updated metadata
- ✅ **Responsive design** - Mobile-friendly UI

---

## 🎯 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 3. Connect Your Wallet
- Click "Connect Wallet" button
- Select MetaMask
- Switch to Mantle testnet (app will prompt)
- Get test MNT from [faucet](https://faucet.testnet.mantle.xyz)

### 4. Create Your First Commitment
- Go to `/create`
- Enter a goal
- Choose duration (7-365 days)
- Set amount (0.01+ MNT)
- Click "Lock & Commit"

### 5. View Your Vault
- Go to `/vault`
- See your commitment with countdown timer
- After time passes, claim your tokens!

---

## 📁 Project Structure

```
src/
├── app/
│   ├── page.jsx              # Home page
│   ├── create/page.jsx       # Create commitment
│   └── vault/page.jsx        # View commitments
├── components/
│   ├── WalletConnect.jsx     # Wallet UI
│   ├── CreateForm.jsx        # Form component
│   ├── CommitmentCard.jsx    # Commitment display
│   └── CountdownTimer.jsx    # Timer display
├── contracts/
│   ├── ProofVault.sol        # Smart contract
│   ├── ProofVaultABI.js      # Contract ABI
│   └── contractConfig.js     # Config
└── utils/
    ├── ethers.js             # Web3 utilities
    └── constants.js          # App constants
```

---

## 🔧 Configuration

All configurations are pre-set:
- **Contract Address**: `0xB6568c40822689b58b1e289a26e61525fD2e325C`
- **Network**: Mantle Testnet (Chain ID: 5003)
- **RPC**: `https://rpc.testnet.mantle.xyz`

To change contract address, edit `src/utils/constants.js`:
```javascript
export const CONTRACT_ADDRESS = "0xYourNewAddress";
```

---

## 📊 Features Overview

### Create Commitment
- Select from 8 categories (Learning, Fitness, Savings, etc.)
- Write your goal (max 100 chars)
- Choose lock duration: 7, 14, 30, 60, 90, 180, or 365 days
- Specify amount to lock (MNT)

### View Commitments
- See all your commitments in vault
- Filter by: All / Active / Claimed
- Real-time countdown timer
- One-click claim after unlock time

### Smart Contract
- Locks tokens safely
- Enforces time-based unlocking
- Prevents double claims
- Transparent on-chain verification

---

## 🎨 UI/UX Highlights

✨ **Dark Theme** - Modern, eye-friendly design
📱 **Responsive** - Works on desktop, tablet, mobile
⚡ **Real-time** - Live countdown timers
🎯 **Intuitive** - Clear user flows
🔐 **Secure** - No hidden transactions

---

## 🧪 Testing Checklist

- [ ] Connect wallet and switch to Mantle
- [ ] Create a commitment with 7-day duration
- [ ] View commitment in vault
- [ ] See countdown timer counting down
- [ ] Filter commitments (All/Active/Claimed)
- [ ] After time passes, click claim
- [ ] See success message and updated status

---

## 📚 Useful Links

- **Mantle Docs**: https://docs.mantle.xyz
- **Mantle Testnet Faucet**: https://faucet.testnet.mantle.xyz
- **ethers.js**: https://docs.ethers.org
- **Next.js**: https://nextjs.org/docs
- **Tailwind CSS**: https://tailwindcss.com/docs

---

## 🐛 Troubleshooting

### Wallet won't connect
- Ensure MetaMask is installed
- Try refreshing the page
- Check if you're on the correct network

### Wrong network error
- Click "Switch to Mantle" button
- Approve network addition in MetaMask
- Refresh page after switching

### No commitments showing
- Ensure wallet is connected
- Check you're on the account that created them
- Wait a moment for the blockchain to confirm

### Low on test MNT
- Visit [Mantle Faucet](https://faucet.testnet.mantle.xyz)
- Enter your wallet address
- Claim free test tokens (once per day)

---

## 🚀 Next Steps (Optional Enhancements)

1. **Add Statistics Dashboard**
   - Total locked amount
   - Completion rate
   - Streak counter

2. **Social Features**
   - Share commitments with friends
   - Leaderboard
   - Badges/NFTs for completion

3. **Multi-Token Support**
   - Accept ERC-20 tokens
   - Different token pools

4. **Advanced Features**
   - Proof submission system
   - Automated unlocking
   - Emergency withdrawal

---

## 💡 Tips

- **For Testing**: Use small amounts like 0.01 MNT
- **For Demo**: Create 7-day commitments to see them complete quickly
- **For Mainnet**: This is testnet only - redeploy contract before mainnet

---

## 📞 Support

Questions? Check:
1. [README.md](./README.md) - Full documentation
2. [Smart contract](./src/contracts/ProofVault.sol) - Contract details
3. GitHub issues - For bug reports

---

**Happy Committing! 🎯**

Put your money where your promise is and prove you can keep it.

*ProofVault v1.0 - Testnet MVP*
