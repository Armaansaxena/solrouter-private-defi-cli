# SolRouter Private DeFi Research CLI

A command-line tool for encrypted AI-powered DeFi research on Solana.
Built using the SolRouter SDK — your queries are encrypted before they
leave your device. SolRouter never sees your prompts.

## Why Private Inference?

Every AI query you make today is logged, stored, and analyzed.
When you research a trading strategy or analyze a token, you're
revealing your intentions to the AI provider.

SolRouter fixes this with end-to-end encryption:
- Prompt encrypted client-side using Arcium RescueCipher
- Routed as an encrypted blob — backend cannot decrypt
- Processed inside AWS Nitro TEE (hardware-isolated)
- Response encrypted with ephemeral key before returning

Your strategy stays yours.

## What This CLI Does

Analyze any Solana token with encrypted AI inference:
- Current price and market cap
- Liquidity assessment
- On-chain signals
- Risk profile
- DeFi opportunity analysis

All without exposing what you're researching to any server.

## Setup

### Prerequisites
- Node.js 18+
- A SolRouter account and API key (solrouter.com)

### Install
```bash
git clone https://github.com/Armaansaxena/solrouter-private-defi-cli
cd solrouter-private-defi-cli
npm install
```

### Configure

Create a `.env` file:
```bash
SOLROUTER_API_KEY=sk_solrouter_your_key_here
```

Get your API key at solrouter.com — no email, no KYC, just connect wallet.

## Usage

### Check your balance
```bash
node --loader ts-node/esm src/index.ts balance
```

### Analyze a token (encrypted)
```bash
node --loader ts-node/esm src/index.ts analyze <token_address>
```

### Examples
```bash
# Analyze USDC
node --loader ts-node/esm src/index.ts analyze EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v

# Analyze any Solana token
node --loader ts-node/esm src/index.ts analyze <your_token_address>
```

## Example Output
```
🔒 SolRouter Private DeFi Research CLI
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🔍 Analyzing token: EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v
🔐 Your query is encrypted — SolRouter cannot see it

📊 Analysis Result:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Token: USDC
Price: $1.00 (stablecoin)
Market Cap: ~$10B+
Liquidity: Very high across all major Solana DEXs
Risk: Low — centralized issuer (Circle), no price risk
DeFi opportunity: Earn 2-5% APY in stablecoin pools

✅ Query processed with end-to-end encryption
```

## How It Works
```
You (CLI)
    │
    ├── SolRouter SDK encrypts prompt client-side
    │
    ▼
SolRouter Backend
    │
    ├── Cannot decrypt. Routes encrypted blob blindly
    │
    ▼
AWS Nitro TEE
    │
    ├── Hardware-isolated decryption
    ├── Sends plaintext to AI provider
    ├── Encrypts response with ephemeral key
    │
    ▼
You (CLI)
    │
    └── Decrypt and display result
```

## Use Cases

- Research token fundamentals without revealing your interest
- Analyze DeFi protocols before entering positions
- Competitive analysis without exposing your strategy
- Agent workflows where query privacy matters

## Built With

- SolRouter SDK (@solrouter/sdk)
- TypeScript
- Solana ecosystem

## License

MIT