# 🔵 SpectraBase AI

**The Autonomous Multi-Spectral Onchain Intelligence, Intent Execution & Reward Engine on Base (Coinbase L2).**

Built for the Base ecosystem by **[Leknax](https://github.com/Lesnak1)**, **SpectraBase AI** connects directly to **live Base Mainnet RPCs** and is powered by **DeepSeek V4 Pro** to provide real-time token security audits, DEX liquidity intelligence, Basename (`.base.eth`) resolution, 1-click onchain intent execution, and a viral **dual-sided Sparks reward & referral economy**.

---

## 💎 Features & Architecture

### 1. 🤖 Autonomous DeepSeek V4 Pro Onchain Agent (Co-Pilot)
- Natural language to executable onchain transaction payloads on Base (e.g., *"Swap 0.05 ETH for AERO on Aerodrome"*, *"Audit 0x9401...*").
- Grounded with real-time onchain tool pre-fetching (Bytecode auditor, Basename resolver, Gas metrics, DexScreener liquidity).
- High precision, cryptographic reasoning with markdown audit reports.

### 2. 🛡️ Security Sentinel & Honeypot Radar
- Direct EVM bytecode inspection on Base Mainnet (`0x` bytecode disassembler).
- Detects honeypots, drainers, fee traps, mint authorities, pausable freezes, and selfdestruct opcodes.
- Provides a comprehensive Risk Score (0-100) and actionable security warnings.

### 3. 📈 Live Base Ecosystem Radar (100% Real Live Data)
- Real-time DexScreener Base DEX pool prices, 24h volume, FDV, and liquidity tracking for major ecosystem tokens (AERO, VIRTUAL, DEGEN, BRETT, USDC, WETH, CLANKER).
- Real-time Base L2 base fee + L1 data blob gas sentinel.

### 4. 🪪 Basename Identity Hub (`.base.eth`)
- Live forward and reverse resolution on Base L2 ENS Resolver contract (`0xC6d566...`).
- Generates 3D-styled cyber onchain identity cards with activity ratings.

### 5. 🎁 Sparks Reward & Dual-Sided Referral Protocol
- **Daily Streak Claimer**: Boost your Sparks multiplier up to **5.0x** with a 7-day streak (with confetti celebration).
- **Dual-Sided Referral Tree**: Referees receive **+250 Sparks Welcome Bonus**; referrers earn **15% Lifetime Sparks** + 5% second-tier referral yield.
- **Tier Progression**: Scout (0-999) -> Operative (1,000-4,999) -> Vanguard (5,000-19,999) -> Archon (20,000+).
- **Verifiable Proof**: Export cryptographically signed certificates of your Sparks and completed quests.
- **Top Builders Leaderboard**: Real-time ranking of top Base ecosystem contributors.

### 6. 📱 Farcaster Mini-App & PWA Optimized
- Embedded `@farcaster/frame-sdk` initialization for native launch inside Warpcast and Base mobile clients (`/.well-known/farcaster.json`).
- Fully responsive cyber-glassmorphic UI with light & dark themes and high-contrast typography.

---

## 🚀 Getting Started Locally

### 1. Clone & Install Dependencies
```bash
git clone https://github.com/Lesnak1/spectrabase-ai.git
cd spectrabase-ai
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

Fill in your DeepSeek API Key:
```env
DEEPSEEK_API_KEY=sk-...
NEXT_PUBLIC_BASE_RPC_URL=https://mainnet.base.org
NEXT_PUBLIC_BASE_SEPOLIA_RPC_URL=https://sepolia.base.org
```

### 3. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🌐 Deploy to Vercel (1-Click)

1. Push this repository to your GitHub account (`https://github.com/Lesnak1/spectrabase-ai`).
2. Go to [Vercel](https://vercel.com/new) and import the repository.
3. Add `DEEPSEEK_API_KEY` in Environment Variables.
4. Click **Deploy**.

---

## 👨‍💻 Creator

Built with 💙 by **[Leknax (Lesnak1)](https://github.com/Lesnak1)** for the **Base (Coinbase L2)** ecosystem.
