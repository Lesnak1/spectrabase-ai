export interface FarcasterUserContext {
  fid?: number;
  username?: string;
  displayName?: string;
  pfpUrl?: string;
  isFarcasterClient: boolean;
}

export async function initFarcasterFrame(): Promise<FarcasterUserContext> {
  if (typeof window === 'undefined') {
    return { isFarcasterClient: false };
  }

  try {
    const sdk = (await import('@farcaster/frame-sdk')).default;
    if (sdk && sdk.actions && typeof sdk.actions.ready === 'function') {
      sdk.actions.ready();
      
      const context = await sdk.context;
      if (context && context.user) {
        return {
          fid: context.user.fid,
          username: context.user.username,
          displayName: context.user.displayName,
          pfpUrl: context.user.pfpUrl,
          isFarcasterClient: true,
        };
      }
    }
  } catch (err) {
    // Normal in standard browser contexts
  }

  return { isFarcasterClient: false };
}
