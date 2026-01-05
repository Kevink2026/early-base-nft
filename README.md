# Early Base NFT

A Base Mini App that calculates when you first used Base and lets you mint a tier NFT based on your OG status.

## Features

- **Tier Calculation**: Discover when you first used Base relative to mainnet launch
- **5 Unique Tiers**:
  - 🏆 Insider Trader (0-30 days)
  - 😎 Unemployed Base Bro (31-90 days)
  - 👃 Serial Butt Sniffer (91-180 days)
  - 📦 Part-time Amazon Driver (181-360 days)
  - 🧘 Chillhouse Staker (361+ days)
- **Share to X**: Generate and share your tier card on X (Twitter)
- **Mint NFT**: Mint an ERC-1155 NFT representing your tier

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Styling**: Tailwind CSS v4
- **Wallet**: Wagmi + Coinbase Smart Wallet
- **UI**: OnchainKit components
- **Smart Contract**: Solidity (ERC-1155)

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Copy the example environment file and fill in your keys:

```bash
cp .env.example .env
```

Required environment variables:
- `NEXT_PUBLIC_CDP_CLIENT_API_KEY` - CDP Client API key
- `NEXT_PUBLIC_ONCHAINKIT_API_KEY` - OnchainKit API key
- `NEXT_PUBLIC_CHAIN_ID` - 84532 (Sepolia) or 8453 (Mainnet)
- `NEXT_PUBLIC_NFT_CONTRACT_ADDRESS` - Deployed NFT contract address
- `NEXT_PUBLIC_APP_URL` - Your app URL for OG images

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## API Endpoints

### GET /api/early?address=0x...

Returns tier information for a wallet address:

```json
{
  "address": "0x...",
  "days": 45,
  "tier": "Unemployed Base Bro",
  "tier_key": "UNEMPLOYED_BASE_BRO",
  "tier_emoji": "😎",
  "tier_color": "#c0c0c0",
  "first_activity_ts": 1695000000,
  "first_activity_date": "2023-09-18T00:00:00.000Z"
}
```

### GET /api/og-image?tier=...&days=...&address=...

Returns a PNG share image (1200x630)

### GET /api/nft-image?tier=1-5

Returns a PNG NFT image (500x500)

### GET /api/metadata/[id]

Returns ERC-1155 metadata JSON for token ID

## Smart Contract Deployment

### Using Foundry

1. Install dependencies:
```bash
cd contracts
forge install OpenZeppelin/openzeppelin-contracts
```

2. Deploy to Base Sepolia:
```bash
forge script script/Deploy.s.sol --rpc-url base_sepolia --broadcast --verify
```

3. Update `NEXT_PUBLIC_NFT_CONTRACT_ADDRESS` in your `.env`

### Contract Details

- **Type**: ERC-1155
- **Token IDs**: 1-5 (one per tier)
- **Minting**: One NFT per tier per wallet
- **Admin**: Owner can perform airdrops

## Project Structure

```
├── app/
│   ├── api/
│   │   ├── early/route.ts        # Tier calculation endpoint
│   │   ├── og-image/route.tsx    # Share image generator
│   │   ├── nft-image/route.tsx   # NFT image generator
│   │   └── metadata/[id]/route.ts # NFT metadata
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx                  # Main app UI
│   └── providers.tsx             # Wagmi + OnchainKit providers
├── components/
│   ├── ui/                       # Base UI components
│   ├── TierCard.tsx              # Tier display card
│   ├── ShareButtons.tsx          # Share to X + copy caption
│   └── MintCard.tsx              # NFT mint UI
├── contracts/
│   ├── EarlyBaseTierNFT.sol      # NFT contract
│   ├── metadata/                 # Static metadata JSONs
│   └── script/Deploy.s.sol       # Foundry deploy script
└── lib/
    ├── constants.ts              # Tier definitions + helpers
    └── utils.ts                  # Utility functions
```

## Configuration

### Switching to Mainnet

1. Update `NEXT_PUBLIC_CHAIN_ID` to `8453`
2. Deploy contract to Base Mainnet
3. Update `NEXT_PUBLIC_NFT_CONTRACT_ADDRESS`

## License

MIT
