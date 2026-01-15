# ProofVault – On-Chain Proof of Commitment

## One-Line Idea
A Next.js app + single smart contract where users lock tokens on-chain for commitments (study, fitness, savings, etc.) and can only claim their stake after the deadline passes.

## Core Concept
**"Put money where your promise is."**

Users commit to something meaningful, stake real tokens, and can only withdraw after time passes. The blockchain ensures accountability—no shortcuts, no excuses.

## MVP Features

### 🎯 Create Commitment
- Lock tokens (MNT) on Mantle testnet
- Set your goal (study, gym, savings, career, etc.)
- Choose duration: 7 days → 365 days
- Transaction confirmed on-chain

### ⏳ Lock Period
- Smart contract holds your tokens
- Real-time countdown timer
- View all your active commitments
- Earn credibility

### ✨ Claim After Deadline
- Only available after lock period ends
- One-click claim to withdraw tokens
- Prove you kept your promise
- Celebrate your commitment

## Tech Stack

### Frontend
- **Next.js 16** - React framework
- **Tailwind CSS** - Styling
- **ethers.js** - Web3 interactions
- **wagmi** - Wallet management
- **RainbowKit** - Beautiful wallet UI

### Smart Contract
- **Solidity 0.8.20**
- **Mantle Testnet** - Deployment network
- **EVM-compatible**

### Blockchain
- **Network**: Mantle Testnet (Chain ID: 5003)
- **Contract Address**: `0xB6568c40822689b58b1e289a26e61525fD2e325C`
- **RPC**: `https://rpc.testnet.mantle.xyz`

## Project Structure

```
proofvault/
├── app/                        # Root layout & pages
│   ├── layout.tsx             # Root layout
│   ├── globals.css            # Global styles
│   └── page.tsx               # Home page (in src/)
├── src/
│   ├── app/
│   │   ├── page.jsx           # Home page
│   │   ├── create/
│   │   │   └── page.jsx       # Create commitment
│   │   └── vault/
│   │       └── page.jsx       # View commitments
│   ├── components/
│   │   ├── WalletConnect.jsx  # Wallet connection
│   │   ├── CreateForm.jsx     # Create form
│   │   ├── CommitmentCard.jsx # Commitment display
│   │   └── CountdownTimer.jsx # Timer display
│   ├── contracts/
│   │   ├── ProofVault.sol     # Smart contract
│   │   ├── ProofVaultABI.js   # Contract ABI
│   │   └── contractConfig.js  # Contract config
│   └── utils/
│       ├── ethers.js          # Web3 utilities
│       └── constants.js       # App constants
├── package.json
├── tsconfig.json
├── postcss.config.mjs
├── tailwind.config.ts
└── README.md
```

## Getting Started

### Prerequisites
- Node.js 18+
- MetaMask or compatible Web3 wallet
- Test MNT tokens on Mantle testnet

### Installation

1. **Clone & Install**
   ```bash
   cd proofvault
   npm install
   ```

2. **Configure Environment** (if needed)
   - Contract address already set in `src/utils/constants.js`
   - Mantle RPC configured in `src/utils/ethers.js`

3. **Run Development Server**
   ```bash
   npm run dev
   ```
   
   Open [http://localhost:3000](http://localhost:3000) in your browser

4. **Connect Wallet**
   - Click "Connect Wallet"
   - Make sure you're on Mantle testnet (app will prompt to switch)
   - Need test MNT? Check [Mantle Testnet Faucet](https://faucet.testnet.mantle.xyz)

## User Flow

### 1. **Home Page** (`/`)
   - Hero section with value proposition
   - Features overview
   - Links to create or view commitments
   - Beautiful dark-themed design

### 2. **Create Commitment** (`/create`)
   - Select category (Learning, Fitness, Savings, etc.)
   - Enter commitment goal
   - Choose lock duration (7-365 days)
   - Specify token amount (MNT)
   - Preview transaction
   - Approve & lock tokens

### 3. **Vault/Dashboard** (`/vault`)
   - View all your commitments
   - Filter: All / Active / Claimed
   - See countdown timer for each
   - Claim after deadline
   - Track completion history

## Smart Contract Functions

### Create Commitment
```solidity
function createCommitment(string calldata goal, uint256 durationDays) external payable
```
- Locks MNT tokens
- Sets unlock time
- Emits `CommitmentCreated` event

### Claim Commitment
```solidity
function claimCommitment(uint256 id) external
```
- Only callable after unlock time
- Only by commitment owner
- Returns tokens to user
- Emits `CommitmentClaimed` event

### View Details
```solidity
function getCommitment(uint256 id) external view returns (...)
function isClaimable(uint256 id) external view returns (bool)
function commitmentCount() external view returns (uint256)
```

## Features Roadmap

### MVP ✅
- ✅ Lock tokens on-chain
- ✅ Set time-based deadlines
- ✅ Claim after deadline
- ✅ View commitments
- ✅ Beautiful UI

### Phase 2 (Planned)
- 📊 Commitment statistics
- 🏆 Leaderboard
- 👥 Social sharing
- 💬 Commitment proof submission
- 🎖️ NFT badges for completion

### Phase 3 (Planned)
- 💰 Multi-token support
- 🌍 Multi-chain deployment
- 👥 Group commitments
- 🤖 AI goal suggestions
- 📱 Mobile app

## Configuration

### Contract Address
Edit in `src/utils/constants.js`:
```javascript
export const CONTRACT_ADDRESS = "0xB6568c40822689b58b1e289a26e61525fD2e325C";
```

### Network Settings
Mantle testnet is pre-configured:
- Chain ID: 5003
- RPC: https://rpc.testnet.mantle.xyz
- Symbol: MNT
- Decimals: 18

### Duration Options
Edit in `src/utils/constants.js`:
```javascript
export const COMMITMENT_DURATIONS = [7, 14, 30, 60, 90, 180, 365];
```

## Building & Deployment

### Build
```bash
npm run build
```

### Start Production
```bash
npm start
```

### Lint
```bash
npm run lint
```

## Deployment to Production

### Vercel (Recommended)
1. Push to GitHub
2. Connect to Vercel
3. Deploy on merge

### Manual
1. Build: `npm run build`
2. Deploy `out` folder to hosting
3. Set environment variables if needed

## Troubleshooting

### Wallet Not Connecting
- Ensure MetaMask is installed
- Check if you're on Mantle testnet
- Try refreshing the page

### Wrong Network Error
- Click "Switch to Mantle" button
- MetaMask will prompt to add network
- Approve and switch

### No Commitments Showing
- Ensure wallet is connected
- Check you're on correct account
- Commitments only show if you created them

### Transaction Failed
- Insufficient MNT balance
- Network congestion
- Smart contract error (check etherscan logs)

## Testing

### Local Testing
1. Use testnet MNT (free from faucet)
2. Create test commitments with small amounts
3. Check vault page for updates

### Test Scenarios
- ✅ Create commitment
- ✅ View countdown timer
- ✅ Wait for unlock (or manipulate time in hardhat)
- ✅ Claim tokens
- ✅ Filter commitments

## Security Notes

⚠️ **This is a testnet MVP**. For mainnet:
- Audit smart contract
- Implement additional validations
- Add access controls
- Consider rate limiting
- Implement proper error handling

## Links & Resources

- **Mantle Docs**: https://docs.mantle.xyz
- **Mantle Faucet**: https://faucet.testnet.mantle.xyz
- **ethers.js Docs**: https://docs.ethers.org
- **Next.js Docs**: https://nextjs.org/docs

## License

MIT License - Feel free to fork and build!

## Support

Questions? Issues? Ideas?
- Check GitHub issues
- Review code comments
- Test on testnet first

---

**Happy Committing! 🚀**

*Put your money where your promise is, and prove you can keep it.*
