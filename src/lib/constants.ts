export const BASE_CHAIN_ID = 8453;
export const BASE_SEPOLIA_CHAIN_ID = 84532;

export const BASE_MAINNET_RPC = 'https://mainnet.base.org';
export const BASE_SEPOLIA_RPC = 'https://sepolia.base.org';
export const BASE_LLAMA_RPC = 'https://base.llamarpc.com';

// Official Base Ecosystem Contracts
export const BASE_CONTRACTS = {
  // Base L2 ENS Resolver for .base.eth domains
  BASENAME_RESOLVER: '0xC6d566A56A1aFf63d31b98dc5B95c029315D3903' as `0x${string}`,
  BASENAME_REGISTRAR: '0x03c4738Ee98aE44591e1A4A4F3CaB6641d95DD9a' as `0x${string}`,
  
  // DEX Routers on Base
  AERODROME_ROUTER: '0xcF77a3Ba9A5CA399B7c97c749566343833341fd7' as `0x${string}`,
  UNISWAP_V3_ROUTER: '0x2626664c2603336E57B271c5C0b26F421741e481' as `0x${string}`,
  UNISWAP_V3_QUOTER: '0x3d4e44Eb1374240CE5F1B871ab261CD16335B76a' as `0x${string}`,

  // Major Verified Base Tokens
  TOKENS: {
    WETH: {
      address: '0x4200000000000000000000000000000000000006' as `0x${string}`,
      symbol: 'WETH',
      name: 'Wrapped Ether',
      decimals: 18,
    },
    USDC: {
      address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913' as `0x${string}`,
      symbol: 'USDC',
      name: 'USD Coin',
      decimals: 6,
    },
    AERO: {
      address: '0x940181a94A35A4569E4529A3CDfB74e48FD98762' as `0x${string}`,
      symbol: 'AERO',
      name: 'Aerodrome',
      decimals: 18,
    },
    VIRTUAL: {
      address: '0x0b3e328455c4059EEb9e3f84b5543F74E24e7E1b' as `0x${string}`,
      symbol: 'VIRTUAL',
      name: 'Virtual Protocol',
      decimals: 18,
    },
    DEGEN: {
      address: '0x4ed4E862860beD51a9570b96d89aF5E1B0Efefed' as `0x${string}`,
      symbol: 'DEGEN',
      name: 'Degen',
      decimals: 18,
    },
    BRETT: {
      address: '0x532f27101965dd16442e59d40670faf5ebb142e4' as `0x${string}`,
      symbol: 'BRETT',
      name: 'Brett',
      decimals: 18,
    },
    HIGHER: {
      address: '0x0578d8A44db98B23BF096A382e016e29a5Ce0ffe' as `0x${string}`,
      symbol: 'HIGHER',
      name: 'Higher',
      decimals: 18,
    },
    CLANKER: {
      address: '0x1bc0c42215582d5A085795f4baDbaC3ff36d1Bcb' as `0x${string}`,
      symbol: 'CLANKER',
      name: 'Clanker',
      decimals: 18,
    }
  }
};

export const ERC20_ABI = [
  {
    type: 'function',
    name: 'balanceOf',
    stateMutability: 'view',
    inputs: [{ name: 'account', type: 'address' }],
    outputs: [{ type: 'uint256' }],
  },
  {
    type: 'function',
    name: 'decimals',
    stateMutability: 'view',
    inputs: [],
    outputs: [{ type: 'uint8' }],
  },
  {
    type: 'function',
    name: 'symbol',
    stateMutability: 'view',
    inputs: [],
    outputs: [{ type: 'string' }],
  },
  {
    type: 'function',
    name: 'name',
    stateMutability: 'view',
    inputs: [],
    outputs: [{ type: 'string' }],
  },
  {
    type: 'function',
    name: 'totalSupply',
    stateMutability: 'view',
    inputs: [],
    outputs: [{ type: 'uint256' }],
  },
  {
    type: 'function',
    name: 'approve',
    stateMutability: 'nonpayable',
    inputs: [
      { name: 'spender', type: 'address' },
      { name: 'amount', type: 'uint256' },
    ],
    outputs: [{ type: 'bool' }],
  },
  {
    type: 'function',
    name: 'transfer',
    stateMutability: 'nonpayable',
    inputs: [
      { name: 'recipient', type: 'address' },
      { name: 'amount', type: 'uint256' },
    ],
    outputs: [{ type: 'bool' }],
  },
] as const;

export const BASENAME_RESOLVER_ABI = [
  {
    type: 'function',
    name: 'addr',
    stateMutability: 'view',
    inputs: [{ name: 'node', type: 'bytes32' }],
    outputs: [{ type: 'address' }],
  },
  {
    type: 'function',
    name: 'name',
    stateMutability: 'view',
    inputs: [{ name: 'node', type: 'bytes32' }],
    outputs: [{ type: 'string' }],
  },
  {
    type: 'function',
    name: 'text',
    stateMutability: 'view',
    inputs: [
      { name: 'node', type: 'bytes32' },
      { name: 'key', type: 'string' },
    ],
    outputs: [{ type: 'string' }],
  },
] as const;

export const DEFAULT_QUESTS = [
  {
    id: 'daily_checkin',
    title: 'Daily Base Check-In',
    description: 'Maintain your daily active streak on Base to boost your Sparks multiplier.',
    category: 'DAILY',
    sparksReward: 100,
    icon: 'Flame',
    actionText: 'Claim Streak',
    routeTarget: 'sparks',
  },
  {
    id: 'ai_security_scan',
    title: 'Contract Security Audit',
    description: 'Use the DeepSeek Security Sentinel to audit any Base contract or token for honeypots.',
    category: 'SECURITY',
    sparksReward: 150,
    icon: 'ShieldCheck',
    actionText: 'Run Scan',
    routeTarget: 'security',
  },
  {
    id: 'resolve_basename',
    title: 'Basename Identity Verification',
    description: 'Inspect and resolve any .base.eth name or reverse resolve your connected wallet.',
    category: 'ONCHAIN',
    sparksReward: 200,
    icon: 'UserCheck',
    actionText: 'Resolve .base.eth',
    routeTarget: 'basename',
  },
  {
    id: 'ai_intent_simulation',
    title: 'AI Intent Swap Synthesizer',
    description: 'Ask DeepSeek to synthesize and simulate a DEX swap intent (e.g. ETH to AERO).',
    category: 'ONCHAIN',
    sparksReward: 250,
    icon: 'Zap',
    actionText: 'Synthesize Intent',
    routeTarget: 'terminal',
  },
  {
    id: 'farcaster_viral_share',
    title: 'Warpcast / X Viral Share',
    description: 'Share your unique SpectraBase referral link on Warpcast or X to build your squad.',
    category: 'SOCIAL',
    sparksReward: 300,
    icon: 'Share2',
    actionText: 'Share Referral',
    routeTarget: 'sparks',
  },
] as const;

// Official Base Builder Attribution
export const BASE_BUILDER_CODE = 'bc_6vmrquxn';
export const BASE_BUILDER_ENCODED_SUFFIX = '0x62635f36766d727175786e0b0080218021802180218021802180218021' as `0x${string}`;

