export type TierLevel = 'Scout' | 'Operative' | 'Vanguard' | 'Archon';

export interface UserSparksProfile {
  address: string;
  sparks: number;
  tier: TierLevel;
  streak: number;
  lastCheckInTimestamp: number;
  referralCode: string;
  referredBy?: string;
  directReferralsCount: number;
  secondaryReferralsCount: number;
  referralEarnings: number;
  completedQuests: string[];
  signatureProof?: string;
}

export interface Quest {
  id: string;
  title: string;
  description: string;
  category: 'DAILY' | 'ONCHAIN' | 'SECURITY' | 'SOCIAL';
  sparksReward: number;
  icon: string;
  actionText: string;
  routeTarget?: string;
}

export interface TokenMarketData {
  address: string;
  symbol: string;
  name: string;
  priceUsd: string;
  priceChange24h: number;
  volume24h: number;
  liquidityUsd: number;
  fdv: number;
  pairAddress: string;
  dexId: string;
  imageUrl?: string;
  verified?: boolean;
}

export interface SecurityAuditReport {
  contractAddress: string;
  contractName?: string;
  isVerified: boolean;
  isOpenSource: boolean;
  hasSelfDestruct: boolean;
  hasMintFunction: boolean;
  isOwnerRenounced: boolean;
  hasHoneypotRisk: boolean;
  buyTaxPercent: number;
  sellTaxPercent: number;
  riskScore: number; // 0 (Safe) to 100 (Extremely Dangerous)
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  warnings: string[];
  positives: string[];
  bytecodeSize: number;
  auditedAt: number;
}

export interface BasenameProfile {
  name: string;
  address: string;
  avatarUrl?: string;
  textRecords: {
    description?: string;
    twitter?: string;
    github?: string;
    farcaster?: string;
    url?: string;
  };
  balanceEth: string;
  activityScore: number;
  isRegistered: boolean;
}

export interface PortfolioScan {
  address: string;
  ethBalance: string;
  tokenBalances: {
    symbol: string;
    name: string;
    balance: string;
    address: string;
  }[];
  totalPortfolioUsd: string;
  scannedAt: number;
}

export interface OnchainIntent {
  intentType: 'SWAP' | 'TRANSFER' | 'BRIDGE' | 'APPROVE' | 'CUSTOM';
  summary: string;
  targetContract: `0x${string}`;
  calldata: `0x${string}`;
  valueWei: string;
  fromToken?: string;
  toToken?: string;
  fromAmount?: string;
  expectedToAmount?: string;
  recipient?: string;
  estimatedGasGwei: number;
  estimatedGasCostUsd: string;
  route: string;
  safetyRating: 'SAFE' | 'CAUTION' | 'SIMULATED';
}

export interface AgentMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: number;
  toolCalls?: {
    toolName: string;
    input: any;
    output?: any;
    status: 'pending' | 'success' | 'error';
  }[];
  intent?: OnchainIntent;
}

export interface BaseGasMetrics {
  l2BaseFeeGwei: number;
  l2PriorityFeeGwei: number;
  l1BlobFeeGwei: number;
  ethPriceUsd: number;
  standardTransferCostUsd: number;
  dexSwapCostUsd: number;
  contractDeployCostUsd: number;
  networkCongestion: 'OPTIMAL' | 'MODERATE' | 'CONGESTED';
}
