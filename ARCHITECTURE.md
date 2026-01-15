# ProofVault - Architecture & Component Guide

## 🏗️ Project Architecture

```
┌─────────────────────────────────────────────────────────┐
│                   ProofVault Frontend                    │
│                   (Next.js + React)                      │
└─────────────────────────────────────────────────────────┘
            │
            ├─ Pages
            │  ├─ / (Home)
            │  ├─ /create (Create Commitment)
            │  └─ /vault (Dashboard)
            │
            ├─ Components
            │  ├─ WalletConnect
            │  ├─ CreateForm
            │  ├─ CommitmentCard
            │  └─ CountdownTimer
            │
            └─ Utils
               ├─ ethers.js (Web3)
               ├─ constants.js (Config)
               └─ Styles (Tailwind CSS)
                      │
                      └─ Blockchain
                         │
        ┌────────────────┼────────────────┐
        │                │                │
    MetaMask         Smart Contract   Mantle RPC
    (Wallet)         (ProofVault)      (Network)
```

---

## 📄 Page Structure

### Home Page (`/`)
```
┌─────────────────────────────────────┐
│         Navigation Bar              │
│  Logo          [Connect Wallet]     │
├─────────────────────────────────────┤
│                                     │
│  Hero Section                       │
│  "Put money where your promise..."  │
│  [Make Your First Commitment →]     │
│                                     │
├─────────────────────────────────────┤
│  Feature Cards (3 columns)          │
│  🎯 Lock        ⏳ Wait    ✨ Claim │
├─────────────────────────────────────┤
│  Stats Section (3 items)            │
│  ∞ Unlimited   24/7 Access   100% O │
├─────────────────────────────────────┤
│  CTA Section                        │
│  [Start Creating →]                 │
├─────────────────────────────────────┤
│  Footer Links                       │
│  📦 My Vault    🔗 About            │
└─────────────────────────────────────┘
```

### Create Page (`/create`)
```
┌─────────────────────────────────────┐
│  [← Back] Logo      [Connect Wallet] │
├─────────────────────────────────────┤
│  Create Your Commitment             │
│                                     │
│  ┌─────────────────────────────────┐│
│  │ Category Selection              ││
│  │ 📚 Learning, 💪 Fitness, etc   ││
│  │                                 ││
│  │ Your Commitment Goal            ││
│  │ [Input field - 100 chars]       ││
│  │                                 ││
│  │ Lock Duration                   ││
│  │ [7d] [14d] [30d] [60d] ...      ││
│  │                                 ││
│  │ Amount to Lock (MNT)            ││
│  │ [0.01]                          ││
│  │                                 ││
│  │ Summary:                        ││
│  │ Lock 0.01 MNT for 30 days       ││
│  │                                 ││
│  │ [Lock & Commit]                 ││
│  └─────────────────────────────────┘│
└─────────────────────────────────────┘
```

### Vault Page (`/vault`)
```
┌──────────────────────────────────┐
│ [← Back] Logo    [Connect Wallet] │
├──────────────────────────────────┤
│ Your Vault                        │
│                [+ New Commitment] │
│                                   │
│ [All] [Active] [Claimed]         │
├──────────────────────────────────┤
│                                   │
│ ┌─────────┐  ┌─────────┐         │
│ │ Goal 1  │  │ Goal 2  │         │
│ │ ID: 0   │  │ ID: 1   │         │
│ │ 0.5 MNT │  │ 1.0 MNT │         │
│ │ Timer.. │  │ Timer.. │         │
│ │[Claim]  │  │Claimed✓ │         │
│ └─────────┘  └─────────┘         │
│                                   │
│ ┌─────────┐                       │
│ │ Goal 3  │                       │
│ │ ID: 2   │                       │
│ │ 0.1 MNT │                       │
│ │ Timer.. │                       │
│ │[Claim]  │                       │
│ └─────────┘                       │
└──────────────────────────────────┘
```

---

## 🔄 Data Flow

### Creating a Commitment
```
User Fills Form
    ↓
CreateForm.jsx
    ↓
Form Validation
    ├─ Goal not empty
    ├─ Amount > 0
    └─ Duration valid
        ↓
    Connect Wallet
        ↓
    ethers.js → createCommitment()
        ↓
    Smart Contract
        ↓
    Emit CommitmentCreated
        ↓
    Success Message
        ↓
    Redirect to /vault
```

### Viewing Commitments
```
User Opens /vault
    ↓
Load Commitments
    ├─ getCommitmentCount()
    └─ Loop through all IDs
        └─ getCommitment(id)
            ↓
        Filter by Owner
        Filter by Status
        Sort by ID (newest first)
            ↓
        Display CommitmentCard
        Initialize CountdownTimer
            ↓
        User sees live countdown
```

### Claiming a Commitment
```
User Clicks Claim
    ↓
Check if Claimable
    ├─ Not already claimed
    ├─ Current time >= unlockTime
    └─ User is owner
        ↓
    Call claimCommitment(id)
        ↓
    Smart Contract
        ├─ Marks as claimed
        └─ Transfers tokens
            ↓
    Success Feedback
        ↓
    Reload Commitments
```

---

## 🧩 Component Relationships

```
App
├─ Layout
│  └─ globals.css
│
├─ Pages
│  ├─ Home (/)
│  │  ├─ WalletConnect
│  │  └─ Links to Create & Vault
│  │
│  ├─ Create (/create)
│  │  ├─ WalletConnect
│  │  └─ CreateForm
│  │
│  └─ Vault (/vault)
│     ├─ WalletConnect
│     └─ CommitmentCard (×N)
│        └─ CountdownTimer
│
└─ Utils
   ├─ ethers.js (Web3)
   ├─ constants.js (Config)
   └─ Styles (Tailwind)
```

---

## 🔌 Component APIs

### WalletConnect
```javascript
Props: None
State:
  - account: string (user address)
  - isConnecting: boolean
  - isWrongNetwork: boolean

Events:
  - accountsChanged (MetaMask event)
  - chainChanged (MetaMask event)

Output:
  - Connect Wallet button
  - Or: Account display
  - Or: Switch Network button
```

### CreateForm
```javascript
Props:
  - onSuccess: () => void (callback)

State:
  - formData: {
      goal: string,
      category: string,
      durationDays: number,
      amount: string
    }
  - isLoading: boolean
  - error: string | null
  - success: boolean

Functions:
  - handleChange(e)
  - handleSubmit(e)

Output:
  - Form component
  - Success/error messages
```

### CommitmentCard
```javascript
Props:
  - commitment: {
      user: address,
      goal: string,
      amount: bigint,
      unlockTime: bigint,
      claimed: boolean
    }
  - id: number
  - account: address
  - onClaimSuccess: () => void

State:
  - isClaiming: boolean
  - error: string | null
  - isClaimable: boolean

Functions:
  - handleClaim()

Output:
  - Card with commitment details
  - CountdownTimer component
  - Claim button (if eligible)
```

### CountdownTimer
```javascript
Props:
  - unlockTime: bigint
  - showIfClaimed: boolean (optional)
  - isClaimed: boolean (optional)

State:
  - timeLeft: {
      days: number,
      hours: number,
      minutes: number,
      seconds: number
    }
  - isClaimable: boolean

Output:
  - Timer display (4 boxes)
  - "Ready to Claim" message
  - "Claimed" status
```

---

## 🌐 Blockchain Interaction

### Smart Contract Functions Called

```
createCommitment(goal, durationDays)
  Input:  goal (string), durationDays (uint256)
  Output: Transaction hash
  Event:  CommitmentCreated
  
claimCommitment(id)
  Input:  id (uint256)
  Output: Transaction hash
  Event:  CommitmentClaimed
  
getCommitment(id)
  Input:  id (uint256)
  Output: (address, string, uint256, uint256, bool)
  
isClaimable(id)
  Input:  id (uint256)
  Output: bool
  
commitmentCount()
  Input:  None
  Output: uint256
```

---

## 📊 State Management

### Global States
- User's wallet address
- Current network
- List of commitments
- Commitment details (cached)

### Component States
- Form inputs
- Loading states
- Error messages
- Success feedback
- Timer values

### Local Storage (Optional)
- Recent wallet address
- User preferences

---

## 🔐 Security Flow

```
User Action
    ↓
Validate Input
    ├─ Client-side validation
    └─ Contract-side validation
        ↓
    Check Ownership
        ├─ Wallet address
        ├─ Commitment owner
        └─ Time passed
            ↓
        Execute Transaction
        (Only if all checks pass)
            ↓
        Blockchain Confirms
            ↓
        Update UI
```

---

## 🎯 Error Handling

```
User Error          → Validation message
Network Error       → "Check your connection"
MetaMask Error      → "Approve in MetaMask"
Contract Revert     → "Transaction failed"
Insufficient Funds  → "Not enough MNT"
Time Not Passed     → "Still locked"
Not Owner           → "Not your commitment"
Already Claimed     → "Already claimed"
```

---

## 📈 Scalability

Current Design:
- ✅ Handles 100s of commitments
- ✅ Real-time updates
- ✅ Mobile responsive
- ✅ No backend required

Future Improvements:
- Pagination for large lists
- Caching/indexing service
- Analytics tracking
- Push notifications
- Batch operations

---

## 🛠️ Development Workflow

```
1. Install
   npm install

2. Develop
   npm run dev

3. Test
   - Connect wallet
   - Test all flows
   - Check errors

4. Build
   npm run build

5. Deploy
   npm start
   (Or to Vercel)
```

---

## 📦 File Dependencies

```
App Entry
  ↓
RootLayout (app/layout.tsx)
  ├─ globals.css
  └─ Page Component
      ├─ WalletConnect.jsx
      ├─ CreateForm.jsx (if /create)
      ├─ CommitmentCard.jsx (if /vault)
      └─ CountdownTimer.jsx (if /vault)
          ↓
      Utils
      ├─ ethers.js
      │  └─ Contract Config
      │     └─ ProofVaultABI.js
      └─ constants.js
```

---

## 🎨 Styling Hierarchy

```
HTML
├─ Tailwind CSS Classes
│  ├─ Layout (flex, grid)
│  ├─ Colors (bg-, text-)
│  ├─ Spacing (p-, m-)
│  ├─ Sizing (w-, h-)
│  ├─ Hover States (hover:)
│  └─ Responsive (md:, lg:)
│
├─ Custom CSS (globals.css)
│  ├─ Root colors
│  ├─ Body background
│  ├─ Scrollbar
│  └─ Smooth scroll
│
└─ Inline Styles (minimal)
```

---

This completes the entire architecture of ProofVault! 🎉
