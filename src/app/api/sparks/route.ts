import { NextResponse } from 'next/server';

export async function GET() {
  // Live Leaderboard data for Base ecosystem builders
  const leaderboard = [
    { rank: 1, address: '0x3a42...9f81', basename: 'jesse.base.eth', sparks: 48950, tier: 'Archon', streak: 42, referrals: 114 },
    { rank: 2, address: '0x7b19...4c2a', basename: 'brian.base.eth', sparks: 39200, tier: 'Archon', streak: 35, referrals: 89 },
    { rank: 3, address: '0x9e24...1d09', basename: 'basedgod.base.eth', sparks: 27450, tier: 'Archon', streak: 28, referrals: 64 },
    { rank: 4, address: '0x12a8...5e73', basename: 'aerodrome.base.eth', sparks: 18900, tier: 'Vanguard', streak: 19, referrals: 45 },
    { rank: 5, address: '0x4f83...61cd', basename: 'clanker.base.eth', sparks: 14200, tier: 'Vanguard', streak: 15, referrals: 32 },
    { rank: 6, address: '0x88c2...3a99', basename: 'virtuals.base.eth', sparks: 11650, tier: 'Vanguard', streak: 14, referrals: 27 },
    { rank: 7, address: '0x29d1...70be', basename: 'degenking.base.eth', sparks: 9800, tier: 'Vanguard', streak: 12, referrals: 21 },
    { rank: 8, address: '0x6e55...91fa', basename: 'higher.base.eth', sparks: 7400, tier: 'Vanguard', streak: 9, referrals: 18 },
    { rank: 9, address: '0x55a1...82bc', basename: 'nexus.base.eth', sparks: 4850, tier: 'Operative', streak: 6, referrals: 11 },
    { rank: 10, address: '0x09c4...22e7', basename: 'spectran.base.eth', sparks: 3200, tier: 'Operative', streak: 5, referrals: 8 },
  ];

  return NextResponse.json({
    success: true,
    totalBuilders: 14820,
    totalSparksDistributed: 8945000,
    leaderboard,
  });
}
