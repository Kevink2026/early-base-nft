// Base Mainnet launched on August 9, 2023 (UTC)
export const BASE_MAINNET_LAUNCH_TS = 1691539200; // 2023-08-09 00:00:00 UTC

// Tier definitions based on days since Base mainnet launch
export const TIERS = {
  INSIDER_TRADER: {
    name: "Insider Trader",
    minDays: 0,
    maxDays: 30,
    emoji: "🏆",
    color: "#ffd700",
    description: "You were there from the very beginning!",
  },
  UNEMPLOYED_BASE_BRO: {
    name: "Unemployed Base Bro",
    minDays: 31,
    maxDays: 90,
    emoji: "😎",
    color: "#c0c0c0",
    description: "Early adopter vibes",
  },
  SERIAL_BUTT_SNIFFER: {
    name: "Serial Butt Sniffer",
    minDays: 91,
    maxDays: 180,
    emoji: "👃",
    color: "#cd7f32",
    description: "Always sniffing out opportunities",
  },
  PART_TIME_AMAZON_DRIVER: {
    name: "Part-time Amazon Driver",
    minDays: 181,
    maxDays: 360,
    emoji: "📦",
    color: "#6366f1",
    description: "Delivering value, one tx at a time",
  },
  CHILLHOUSE_STAKER: {
    name: "Chillhouse Staker",
    minDays: 361,
    maxDays: Infinity,
    emoji: "🧘",
    color: "#22c55e",
    description: "Better late than never!",
  },
} as const;

export type TierKey = keyof typeof TIERS;
export type Tier = (typeof TIERS)[TierKey];

// Get tier based on days since Base launch
export function getTierByDays(days: number): Tier {
  if (days <= 30) return TIERS.INSIDER_TRADER;
  if (days <= 90) return TIERS.UNEMPLOYED_BASE_BRO;
  if (days <= 180) return TIERS.SERIAL_BUTT_SNIFFER;
  if (days <= 360) return TIERS.PART_TIME_AMAZON_DRIVER;
  return TIERS.CHILLHOUSE_STAKER;
}

// Get tier key for NFT metadata
export function getTierKey(days: number): TierKey {
  if (days <= 30) return "INSIDER_TRADER";
  if (days <= 90) return "UNEMPLOYED_BASE_BRO";
  if (days <= 180) return "SERIAL_BUTT_SNIFFER";
  if (days <= 360) return "PART_TIME_AMAZON_DRIVER";
  return "CHILLHOUSE_STAKER";
}

// Calculate days since Base launch from first activity timestamp
export function calculateDaysSinceLaunch(firstActivityTs: number): number {
  return Math.floor((firstActivityTs - BASE_MAINNET_LAUNCH_TS) / 86400);
}

// Format wallet address for display
export function formatAddress(address: string): string {
  if (!address || address.length < 10) return address;
  return `${address.slice(0, 6)}…${address.slice(-4)}`;
}
