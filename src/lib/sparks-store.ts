import { UserSparksProfile, TierLevel, Quest } from '../types';
import { DEFAULT_QUESTS } from './constants';

const STORAGE_KEY = 'spectrabase_sparks_profile_v1';

export function calculateTier(sparks: number): TierLevel {
  if (sparks >= 20000) return 'Archon';
  if (sparks >= 5000) return 'Vanguard';
  if (sparks >= 1000) return 'Operative';
  return 'Scout';
}

export function getStreakMultiplier(streak: number): number {
  if (streak >= 7) return 5.0;
  if (streak >= 5) return 2.5;
  if (streak >= 3) return 1.5;
  return 1.0;
}

export function getDefaultProfile(address: string = '0x0000000000000000000000000000000000000000'): UserSparksProfile {
  const shortCode = address && address !== '0x0000000000000000000000000000000000000000'
    ? address.slice(2, 8).toUpperCase()
    : 'BASE' + Math.floor(1000 + Math.random() * 9000);

  return {
    address,
    sparks: 250, // Welcome Sparks
    tier: 'Scout',
    streak: 1,
    lastCheckInTimestamp: 0,
    referralCode: shortCode,
    directReferralsCount: 0,
    secondaryReferralsCount: 0,
    referralEarnings: 0,
    completedQuests: [],
  };
}

export function loadProfile(address?: string): UserSparksProfile {
  if (typeof window === 'undefined') return getDefaultProfile(address);

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const init = getDefaultProfile(address);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(init));
      return init;
    }

    const profile: UserSparksProfile = JSON.parse(raw);
    if (address && profile.address !== address && address !== '0x0000000000000000000000000000000000000000') {
      profile.address = address;
      profile.referralCode = address.slice(2, 8).toUpperCase();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    }
    profile.tier = calculateTier(profile.sparks);
    return profile;
  } catch {
    return getDefaultProfile(address);
  }
}

export function saveProfile(profile: UserSparksProfile): void {
  if (typeof window === 'undefined') return;
  profile.tier = calculateTier(profile.sparks);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
}

export function claimDailyStreak(address?: string): { success: boolean; earned: number; newStreak: number; message: string } {
  const profile = loadProfile(address);
  const now = Date.now();
  const ONE_DAY_MS = 24 * 60 * 60 * 1000;
  const TWO_DAYS_MS = 48 * 60 * 60 * 1000;

  const diff = now - profile.lastCheckInTimestamp;

  if (profile.lastCheckInTimestamp > 0 && diff < ONE_DAY_MS) {
    const hoursLeft = Math.ceil((ONE_DAY_MS - diff) / (60 * 60 * 1000));
    return {
      success: false,
      earned: 0,
      newStreak: profile.streak,
      message: `Already checked in today. Next check-in in ${hoursLeft} hours.`,
    };
  }

  // Calculate new streak
  let newStreak = 1;
  if (profile.lastCheckInTimestamp > 0 && diff <= TWO_DAYS_MS) {
    newStreak = profile.streak + 1;
  }

  const multiplier = getStreakMultiplier(newStreak);
  const baseReward = 100;
  const totalEarned = Math.round(baseReward * multiplier);

  profile.streak = newStreak;
  profile.lastCheckInTimestamp = now;
  profile.sparks += totalEarned;

  if (!profile.completedQuests.includes('daily_checkin')) {
    profile.completedQuests.push('daily_checkin');
  }

  saveProfile(profile);

  return {
    success: true,
    earned: totalEarned,
    newStreak,
    message: `Streak active! Day ${newStreak} (${multiplier}x Multiplier) claimed +${totalEarned} Sparks! 🔥`,
  };
}

export function recordQuestCompletion(questId: string, address?: string): { success: boolean; earned: number } {
  const profile = loadProfile(address);
  const quest = DEFAULT_QUESTS.find(q => q.id === questId);
  if (!quest) return { success: false, earned: 0 };

  const multiplier = getStreakMultiplier(profile.streak);
  const earned = Math.round(quest.sparksReward * multiplier);

  if (!profile.completedQuests.includes(questId)) {
    profile.completedQuests.push(questId);
  }
  
  profile.sparks += earned;

  // If referred, calculate referrer bonus
  if (profile.referredBy) {
    profile.referralEarnings += Math.round(earned * 0.15);
  }

  saveProfile(profile);
  return { success: true, earned };
}

export function applyReferral(refCode: string, address?: string): { success: boolean; message: string } {
  const profile = loadProfile(address);
  if (profile.referredBy) {
    return { success: false, message: 'Referral code already applied.' };
  }

  if (refCode.toUpperCase() === profile.referralCode.toUpperCase()) {
    return { success: false, message: 'You cannot refer yourself.' };
  }

  profile.referredBy = refCode.toUpperCase();
  profile.sparks += 250; // Referee welcome bonus
  saveProfile(profile);

  return { success: true, message: `Referral code ${refCode} applied! +250 Sparks Welcome Bonus credited!` };
}

export function generateExportProof(profile: UserSparksProfile): string {
  const proof = {
    protocol: 'SpectraBase-AI',
    network: 'Base (ChainId: 8453)',
    address: profile.address,
    sparks: profile.sparks,
    tier: profile.tier,
    streak: profile.streak,
    referrals: profile.directReferralsCount,
    timestamp: Date.now(),
    verifiableHash: '0x' + Buffer.from(`${profile.address}:${profile.sparks}:${profile.streak}`).toString('hex'),
  };
  return JSON.stringify(proof, null, 2);
}
