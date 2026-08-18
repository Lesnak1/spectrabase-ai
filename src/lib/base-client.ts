import { createPublicClient, http, fallback } from 'viem';
import { base, baseSepolia } from 'viem/chains';
import { BASE_MAINNET_RPC, BASE_LLAMA_RPC, BASE_SEPOLIA_RPC } from './constants';

export const publicClient = createPublicClient({
  chain: base,
  transport: fallback([
    http(process.env.NEXT_PUBLIC_BASE_RPC_URL || BASE_MAINNET_RPC),
    http(BASE_LLAMA_RPC),
    http('https://1rpc.io/base'),
    http('https://base-rpc.publicnode.com'),
  ]),
  batch: {
    multicall: true,
  },
});

export const sepoliaClient = createPublicClient({
  chain: baseSepolia,
  transport: http(process.env.NEXT_PUBLIC_BASE_SEPOLIA_RPC_URL || BASE_SEPOLIA_RPC),
});

export function getClient(chainId: number = 8453) {
  return chainId === 84532 ? sepoliaClient : publicClient;
}
