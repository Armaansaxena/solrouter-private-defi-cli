import 'dotenv/config';
import { SolRouter } from '@solrouter/sdk';

const API_KEY = process.env.SOLROUTER_API_KEY;

if (!API_KEY) {
  console.error('❌ Missing SOLROUTER_API_KEY in .env file');
  process.exit(1);
}

const client = new SolRouter({ apiKey: API_KEY });

async function analyzeToken(tokenAddress: string) {
  console.log('\n🔒 SolRouter Private DeFi Research CLI');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log(`🔍 Analyzing token: ${tokenAddress}`);
  console.log('🔐 Your query is encrypted — SolRouter cannot see it\n');

  try {
    const response = await client.chat(
      `Analyze this Solana token: ${tokenAddress}. 
       Cover: current price, market cap, liquidity, 
       on-chain signals, risk assessment, and whether 
       it looks like a good DeFi opportunity right now.`
    );

    console.log('📊 Analysis Result:');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log(response.message);
    console.log('\n✅ Query processed with end-to-end encryption');

  } catch (error: any) {
    console.error('❌ Error:', error.message);
  }
}

async function checkBalance() {
  console.log('\n💰 Checking SolRouter account balance...');
  try {
    const balance = await client.getBalance();
    console.log(`Balance: ${JSON.stringify(balance)}`);
  } catch (error: any) {
    console.error('❌ Error:', error.message);
  }
}

async function main() {
  const command = process.argv[2];
  const arg = process.argv[3];

  switch (command) {
    case 'analyze':
      if (!arg) {
        console.error('❌ Usage: node --loader ts-node/esm src/index.ts analyze <token_address>');
        process.exit(1);
      }
      await analyzeToken(arg);
      break;

    case 'balance':
      await checkBalance();
      break;

    default:
      console.log(`
🔒 SolRouter Private DeFi Research CLI

Your queries are encrypted end-to-end.
SolRouter never sees your prompts.

Usage:
  node --loader ts-node/esm src/index.ts analyze <token_address>
  node --loader ts-node/esm src/index.ts balance

Examples:
  node --loader ts-node/esm src/index.ts analyze EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v
  node --loader ts-node/esm src/index.ts balance
      `);
  }
}

main().catch(console.error);