# Bungee Lite (EVM + Solana)

Minimal Next.js 15 app with [Bungee](https://docs.bungee.exchange/bungee-api/bungee-lite) swap/bridge widget, [Reown AppKit](https://docs.reown.com/appkit/next/core/installation) for wallet connection (EVM + Solana), and Solana wallet-adapter providers.

## Stack

- **Next.js 15**, **React 19.2.4**
- **Wagmi** + **Viem** (EVM)
- **Reown AppKit** (Wagmi + Solana adapters)
- **@socket.tech/bungee** – swap/bridge widget
- **@solana/wallet-adapter-react** – Solana wallet context for Bungee

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment

Copy `.env.example` to `.env.local` and set:

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_REOWN_PROJECT_ID` | Reown (WalletConnect) project ID from [Reown Dashboard](https://dashboard.reown.com) |
| `NEXT_PUBLIC_BUNGEE_API_KEY` | Bungee API key for the widget |
| `NEXT_PUBLIC_SOLANA_RPC_URL` | (Optional) Solana RPC URL; defaults to mainnet-beta |

## Docs

- [Bungee Lite](https://docs.bungee.exchange/bungee-api/bungee-lite)
- [Bungee npm](https://www.npmjs.com/package/@socket.tech/bungee)
- [Reown AppKit – Next.js](https://docs.reown.com/appkit/next/core/installation)
