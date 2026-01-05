import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";
import { getTierByDays, formatAddress } from "@/lib/constants";

export const runtime = "edge";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const tier = searchParams.get("tier") || "Unknown Tier";
  const days = searchParams.get("days") || "?";
  const address = searchParams.get("address") || "0x0000...0000";

  const tierInfo = getTierByDays(Number(days) || 999);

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
          padding: "40px",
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
            background: `radial-gradient(circle at 50% 0%, ${tierInfo.color}33 0%, transparent 50%)`,
          }}
        />

        {/* Base logo / branding */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            marginBottom: "20px",
          }}
        >
          <div
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "8px",
              backgroundColor: "#0052ff",
              marginRight: "12px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "white",
              fontSize: "24px",
              fontWeight: "bold",
            }}
          >
            B
          </div>
          <span style={{ color: "#666", fontSize: "24px" }}>
            Early Base NFT
          </span>
        </div>

        {/* Tier emoji */}
        <div style={{ fontSize: "80px", marginBottom: "20px" }}>
          {tierInfo.emoji}
        </div>

        {/* Tier name - big */}
        <div
          style={{
            fontSize: "56px",
            fontWeight: "bold",
            color: tierInfo.color,
            marginBottom: "20px",
            textAlign: "center",
          }}
        >
          {tier}
        </div>

        {/* Days after launch */}
        <div
          style={{
            fontSize: "32px",
            color: "#888",
            marginBottom: "30px",
          }}
        >
          {days} days after Base launch
        </div>

        {/* Wallet address */}
        <div
          style={{
            fontSize: "20px",
            color: "#555",
            fontFamily: "monospace",
            marginBottom: "40px",
          }}
        >
          {formatAddress(address)}
        </div>

        {/* Footer */}
        <div
          style={{
            position: "absolute",
            bottom: "30px",
            display: "flex",
            alignItems: "center",
            fontSize: "18px",
            color: "#444",
          }}
        >
          <span>Check yours in Base App</span>
          <div
            style={{
              width: "8px",
              height: "8px",
              borderRadius: "50%",
              backgroundColor: "#0052ff",
              marginLeft: "12px",
            }}
          />
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
