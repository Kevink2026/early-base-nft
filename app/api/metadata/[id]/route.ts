import { NextRequest, NextResponse } from "next/server";

// Tier metadata
const TIERS: Record<
  string,
  {
    name: string;
    description: string;
    daysRange: string;
    rarity: string;
    emoji: string;
  }
> = {
  "1": {
    name: "Insider Trader",
    description:
      "You were there from the very beginning! First Base activity within 30 days of mainnet launch.",
    daysRange: "0-30",
    rarity: "Legendary",
    emoji: "🏆",
  },
  "2": {
    name: "Unemployed Base Bro",
    description:
      "Early adopter vibes! First Base activity within 31-90 days of mainnet launch.",
    daysRange: "31-90",
    rarity: "Epic",
    emoji: "😎",
  },
  "3": {
    name: "Serial Butt Sniffer",
    description:
      "Always sniffing out opportunities! First Base activity within 91-180 days of mainnet launch.",
    daysRange: "91-180",
    rarity: "Rare",
    emoji: "👃",
  },
  "4": {
    name: "Part-time Amazon Driver",
    description:
      "Delivering value, one tx at a time! First Base activity within 181-360 days of mainnet launch.",
    daysRange: "181-360",
    rarity: "Uncommon",
    emoji: "📦",
  },
  "5": {
    name: "Chillhouse Staker",
    description:
      "Better late than never! First Base activity 361+ days after mainnet launch.",
    daysRange: "361+",
    rarity: "Common",
    emoji: "🧘",
  },
};

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const tierId = id.replace(".json", "");

  const tier = TIERS[tierId];

  if (!tier) {
    return NextResponse.json({ error: "Invalid tier ID" }, { status: 404 });
  }

  const appUrl = process.env.NEXT_PUBLIC_APP_URL || "https://earlybase.app";

  // Generate dynamic image URL
  const imageUrl = `${appUrl}/api/nft-image?tier=${tierId}`;

  const metadata = {
    name: tier.name,
    description: tier.description,
    image: imageUrl,
    external_url: appUrl,
    attributes: [
      {
        trait_type: "Tier",
        value: tier.name,
      },
      {
        trait_type: "Days Range",
        value: tier.daysRange,
      },
      {
        trait_type: "Rarity",
        value: tier.rarity,
      },
      {
        trait_type: "Emoji",
        value: tier.emoji,
      },
    ],
  };

  return NextResponse.json(metadata);
}
