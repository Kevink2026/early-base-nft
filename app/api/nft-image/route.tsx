import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";

export const runtime = "edge";

// Tier info
const TIERS: Record<
  string,
  { name: string; emoji: string; color: string; daysRange: string }
> = {
  "1": {
    name: "Insider Trader",
    emoji: "🏆",
    color: "#ffd700",
    daysRange: "0-30",
  },
  "2": {
    name: "Unemployed Base Bro",
    emoji: "😎",
    color: "#c0c0c0",
    daysRange: "31-90",
  },
  "3": {
    name: "Serial Butt Sniffer",
    emoji: "👃",
    color: "#cd7f32",
    daysRange: "91-180",
  },
  "4": {
    name: "Part-time Amazon Driver",
    emoji: "📦",
    color: "#6366f1",
    daysRange: "181-360",
  },
  "5": {
    name: "Chillhouse Staker",
    emoji: "🧘",
    color: "#22c55e",
    daysRange: "361+",
  },
};

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const tierId = searchParams.get("tier") || "5";

  const tier = TIERS[tierId] || TIERS["5"];

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0a0a0a",
          position: "relative",
        }}
      >
        {/* Background gradient */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: `radial-gradient(circle at 50% 30%, ${tier.color}44 0%, transparent 60%)`,
          }}
        />

        {/* Border effect */}
        <div
          style={{
            position: "absolute",
            top: "20px",
            left: "20px",
            right: "20px",
            bottom: "20px",
            border: `3px solid ${tier.color}`,
            borderRadius: "24px",
            opacity: 0.3,
          }}
        />

        {/* Content */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 10,
          }}
        >
          {/* Base logo */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              marginBottom: "30px",
            }}
          >
            <div
              style={{
                width: "50px",
                height: "50px",
                borderRadius: "12px",
                backgroundColor: "#0052ff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "white",
                fontSize: "30px",
                fontWeight: "bold",
              }}
            >
              B
            </div>
            <span
              style={{
                marginLeft: "15px",
                color: "#888",
                fontSize: "28px",
              }}
            >
              Early Base NFT
            </span>
          </div>

          {/* Emoji */}
          <div style={{ fontSize: "120px", marginBottom: "20px" }}>
            {tier.emoji}
          </div>

          {/* Tier name */}
          <div
            style={{
              fontSize: "48px",
              fontWeight: "bold",
              color: tier.color,
              marginBottom: "15px",
              textAlign: "center",
            }}
          >
            {tier.name}
          </div>

          {/* Days range */}
          <div
            style={{
              fontSize: "24px",
              color: "#666",
              marginBottom: "30px",
            }}
          >
            {tier.daysRange} days after Base launch
          </div>

          {/* NFT badge */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 20px",
              backgroundColor: `${tier.color}22`,
              borderRadius: "999px",
              border: `1px solid ${tier.color}44`,
            }}
          >
            <span style={{ color: tier.color, fontSize: "16px" }}>
              Tier #{tierId} NFT
            </span>
          </div>
        </div>
      </div>
    ),
    {
      width: 500,
      height: 500,
    }
  );
}
