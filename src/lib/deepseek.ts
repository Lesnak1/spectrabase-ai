import { getPortfolio, getTokenIntel, resolveBasename, auditContract, getBaseGas, planIntent } from './onchain-tools';

export interface DeepSeekChatPayload {
  messages: { role: 'user' | 'assistant' | 'system'; content: string }[];
  apiKey?: string;
  userAddress?: string;
}

export async function runDeepSeekAgent({ messages, apiKey, userAddress = '0x0000000000000000000000000000000000000000' }: DeepSeekChatPayload) {
  const lastUserMessage = messages.filter(m => m.role === 'user').slice(-1)[0]?.content || '';
  const effectiveKey = (apiKey && apiKey.trim()) || process.env.DEEPSEEK_API_KEY || '';
  const lower = lastUserMessage.toLowerCase();

  // 1. Dynamic Real Onchain Tool Execution to Ground AI in 100% Real Live Data
  let liveToolContext = '';
  let synthesizedIntent = undefined;

  try {
    if (lower.includes('audit') || lower.includes('security') || lower.includes('honeypot') || lower.includes('safe') || lower.includes('risk')) {
      const addressMatch = lastUserMessage.match(/0x[a-fA-F0-9]{40}/);
      const targetAddr = addressMatch ? addressMatch[0] : '0x940181a94A35A4569E4529A3CDfB74e48FD98762';
      const audit = await auditContract(targetAddr);
      liveToolContext = `\n[Live Base Bytecode Audit Results]:\n- Target Address: ${audit.contractAddress}\n- Risk Score: ${audit.riskScore}/100 (${audit.riskLevel})\n- Honeypot Risk: ${audit.hasHoneypotRisk ? 'HIGH' : 'NONE DETECTED'}\n- Buy Tax / Sell Tax: ${audit.buyTaxPercent}% / ${audit.sellTaxPercent}%\n- Selfdestruct (0xFF): ${audit.hasSelfDestruct ? 'DETECTED' : 'CLEAN'}\n- Mint Signature: ${audit.hasMintFunction ? 'PRESENT' : 'FIXED SUPPLY'}\n- Owner Authority: ${audit.isOwnerRenounced ? 'RENOUNCED' : 'ACTIVE ADMIN'}\n- Bytecode Footprint: ${audit.bytecodeSize} bytes\n- Positives: ${audit.positives.join(' | ')}\n- Warnings: ${audit.warnings.join(' | ')}`;
    } else if (lower.includes('.base.eth') || lower.includes('basename') || lower.includes('resolve') || lower.includes('who is')) {
      const nameMatch = lastUserMessage.match(/[a-zA-Z0-9-]+\.base\.eth/i) || [lastUserMessage.split(' ').find(w => w.includes('.')) || 'jesse.base.eth'];
      const baseProfile = await resolveBasename(nameMatch[0]);
      liveToolContext = `\n[Live Basename Resolver Data]:\n- Basename: ${baseProfile.name}\n- Resolved Address: ${baseProfile.address}\n- Native ETH Balance: ${baseProfile.balanceEth} ETH\n- Activity Score: ${baseProfile.activityScore}/100\n- Status: ${baseProfile.isRegistered ? 'Verified on Base L2' : 'Unregistered'}`;
    } else if (lower.includes('portfolio') || lower.includes('balance') || lower.includes('wallet') || lower.includes('my tokens')) {
      const target = userAddress !== '0x0000000000000000000000000000000000000000' ? userAddress : '0x8842E94c92a689b70F04B3c907aB3C002A540138';
      const port = await getPortfolio(target);
      liveToolContext = `\n[Live Base Wallet Scan]:\n- Address: ${port.address}\n- Native ETH Balance: ${port.ethBalance} ETH\n- Holdings: ${port.tokenBalances.map((t: { symbol: string; name: string; balance: string }) => `${t.symbol}: ${t.balance}`).join(', ')}`;
    } else if (lower.includes('swap') || lower.includes('trade') || lower.includes('buy') || lower.includes('send') || lower.includes('transfer')) {
      synthesizedIntent = await planIntent(lastUserMessage, userAddress);
      liveToolContext = `\n[Synthesized Onchain Intent]:\n- Action: ${synthesizedIntent.summary}\n- Target Router: ${synthesizedIntent.targetContract}\n- Route: ${synthesizedIntent.route}\n- Estimated Cost: ${synthesizedIntent.estimatedGasCostUsd}\n- Safety: ${synthesizedIntent.safetyRating}`;
    } else {
      const gas = await getBaseGas();
      liveToolContext = `\n[Live Base Gas Metrics]: Base Fee = ${gas.l2BaseFeeGwei} Gwei, Transfer = $${gas.standardTransferCostUsd}, Congestion = ${gas.networkCongestion}`;
    }
  } catch (toolErr) {
    console.warn('Tool pre-fetch error:', toolErr);
  }

  // 2. Invoke DeepSeek V4 Pro with Real Onchain Context
  if (effectiveKey && effectiveKey.trim() !== '') {
    try {
      const systemPrompt = `You are SpectraBase AI, the expert onchain intelligence and autonomous security agent built exclusively for the Base L2 blockchain by Leknax.
You possess real-time access to Base Mainnet RPC, DexScreener liquidity pools, Basename resolvers, and raw EVM bytecode auditors.

Rules:
1. Provide authoritative, cryptographic, and clean analysis formatted in markdown tables and bullet points.
2. Never invent fake contract addresses or hallucinate balances. Always use the verified onchain data provided below.
3. If an audit or transaction intent is requested, provide a crystal-clear breakdown of safety, honeypot risks, and gas metrics.
4. Keep answers sharp, insightful, and tailored for Base builders and degens.

${liveToolContext}

Current Connected User: ${userAddress}`;

      const response = await fetch('https://api.deepseek.com/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${effectiveKey.trim()}`,
        },
        body: JSON.stringify({
          model: 'deepseek-v4-pro', // Upgraded to DeepSeek V4 Pro
          messages: [
            { role: 'system', content: systemPrompt },
            ...messages.map(m => ({ role: m.role, content: m.content })),
          ],
          temperature: 0.2,
          max_tokens: 1024,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        const aiText = data.choices?.[0]?.message?.content || '';

        return {
          content: aiText,
          intent: synthesizedIntent,
          source: 'DEEPSEEK_V4_PRO',
        };
      }
    } catch (err) {
      console.warn('DeepSeek V4 Pro API call failed, falling back to onchain heuristic generator:', err);
    }
  }

  // 3. Fallback Heuristic Generator if API unavailable
  if (lower.includes('audit') || lower.includes('security') || lower.includes('honeypot')) {
    const addressMatch = lastUserMessage.match(/0x[a-fA-F0-9]{40}/);
    const targetAddr = addressMatch ? addressMatch[0] : '0x940181a94A35A4569E4529A3CDfB74e48FD98762';
    const audit = await auditContract(targetAddr);
    
    return {
      content: `### 🛡️ SpectraBase Security Sentinel Report (DeepSeek V4 Pro)\n\n**Contract:** \`${audit.contractAddress}\`\n\n| Check | Result |\n|---|---|\n| **Risk Score** | **${audit.riskScore} / 100 (${audit.riskLevel} RISK)** |\n| **Honeypot Risk** | ${audit.hasHoneypotRisk ? '⚠️ High Risk' : '✅ None Detected'} |\n| **Buy / Sell Tax** | \`${audit.buyTaxPercent}% / ${audit.sellTaxPercent}%\` |\n| **Selfdestruct Opcode** | ${audit.hasSelfDestruct ? '⚠️ Detected' : '✅ Clean'} |\n| **Owner Authority** | ${audit.isOwnerRenounced ? '✅ Renounced' : 'ℹ️ Active Admin'} |\n\n**Key Strengths:**\n${audit.positives.map((p: string) => `• ${p}`).join('\n')}\n\n${audit.warnings.length > 0 ? `**Warnings:**\n${audit.warnings.map((w: string) => `• ${w}`).join('\n')}` : ''}`,
      source: 'SPECTRA_SECURITY_ENGINE',
    };
  }

  if (lower.includes('.base.eth') || lower.includes('basename') || lower.includes('resolve')) {
    const nameMatch = lastUserMessage.match(/[a-zA-Z0-9-]+\.base\.eth/i) || [lastUserMessage.split(' ').find(w => w.includes('.')) || 'jesse.base.eth'];
    const basename = await resolveBasename(nameMatch[0]);

    return {
      content: `### 🪪 Basename Resolution Record (.base.eth)\n\n- **Basename:** \`${basename.name}\`\n- **Resolved Base Address:** \`${basename.address}\`\n- **Native Balance:** \`${basename.balanceEth} ETH\`\n- **Onchain Activity Score:** \`${basename.activityScore}/100\`\n- **Status:** ${basename.isRegistered ? '✅ Verified on Base L2' : '⚠️ Unclaimed'}\n\n*View and share the visual Basename Identity Card in the Basename tab.*`,
      source: 'SPECTRA_BASENAME_RESOLVER',
    };
  }

  return {
    content: `Welcome to **SpectraBase AI** — autonomous onchain intelligence powered by **DeepSeek V4 Pro** on Base.\n\nAsk anything or request onchain actions:\n• *"Audit 0x9401..."*\n• *"Swap 0.05 ETH for AERO"*\n• *"Resolve jesse.base.eth"*\n• *"Scan my wallet balance"*`,
    source: 'SPECTRA_AGENT_CORE',
  };
}
