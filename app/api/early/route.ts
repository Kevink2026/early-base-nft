import { NextRequest, NextResponse } from "next/server";
import {
  BASE_MAINNET_LAUNCH_TS,
  calculateDaysSinceLaunch,
  getTierByDays,
  getTierKey,
} from "@/lib/constants";

// CDP API endpoint for fetching address history
const CDP_API_BASE = "https://api.developer.coinbase.com/rpc/v1/base";

interface TransactionResponse {
  result?: {
    transfers?: Array<{
      blockTimestamp?: string;
    }>;
  };
}

async function getFirstBaseActivity(address: string): Promise<number | null> {
  const apiKey = process.env.NEXT_PUBLIC_CDP_CLIENT_API_KEY;

  if (!apiKey) {
    console.error("CDP API key not configured");
    return null;
  }

  try {
    // Use CDP's alchemy-compatible API to get address history
    // Fetch asset transfers for the address (both from and to)
    const response = await fetch(`${CDP_API_BASE}/${apiKey}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: 1,
        method: "alchemy_getAssetTransfers",
        params: [
          {
            fromAddress: address,
            category: ["external", "internal", "erc20", "erc721", "erc1155"],
            order: "asc",
            maxCount: "0x1",
            withMetadata: true,
          },
        ],
      }),
    });

    const fromData: TransactionResponse = await response.json();

    // Also check transfers TO this address
    const toResponse = await fetch(`${CDP_API_BASE}/${apiKey}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: 2,
        method: "alchemy_getAssetTransfers",
        params: [
          {
            toAddress: address,
            category: ["external", "internal", "erc20", "erc721", "erc1155"],
            order: "asc",
            maxCount: "0x1",
            withMetadata: true,
          },
        ],
      }),
    });

    const toData: TransactionResponse = await toResponse.json();

    // Get timestamps from both queries
    const timestamps: number[] = [];

    if (fromData.result?.transfers?.[0]?.blockTimestamp) {
      timestamps.push(
        new Date(fromData.result.transfers[0].blockTimestamp).getTime() / 1000
      );
    }

    if (toData.result?.transfers?.[0]?.blockTimestamp) {
      timestamps.push(
        new Date(toData.result.transfers[0].blockTimestamp).getTime() / 1000
      );
    }

    if (timestamps.length === 0) {
      return null;
    }

    // Return the earliest timestamp
    return Math.min(...timestamps);
  } catch (error) {
    console.error("Error fetching first Base activity:", error);
    return null;
  }
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const address = searchParams.get("address");

  if (!address) {
    return NextResponse.json(
      { error: "Address parameter is required" },
      { status: 400 }
    );
  }

  // Validate address format
  if (!/^0x[a-fA-F0-9]{40}$/.test(address)) {
    return NextResponse.json(
      { error: "Invalid Ethereum address format" },
      { status: 400 }
    );
  }

  const firstActivityTs = await getFirstBaseActivity(address);

  if (firstActivityTs === null) {
    return NextResponse.json(
      {
        error: "No Base activity found for this address",
        address,
        has_activity: false,
      },
      { status: 404 }
    );
  }

  // Ensure activity is after Base launch
  const effectiveTs = Math.max(firstActivityTs, BASE_MAINNET_LAUNCH_TS);
  const days = calculateDaysSinceLaunch(effectiveTs);
  const tier = getTierByDays(days);
  const tierKey = getTierKey(days);

  return NextResponse.json({
    address,
    days,
    tier: tier.name,
    tier_key: tierKey,
    tier_emoji: tier.emoji,
    tier_color: tier.color,
    tier_description: tier.description,
    first_activity_ts: firstActivityTs,
    first_activity_date: new Date(firstActivityTs * 1000).toISOString(),
    base_launch_ts: BASE_MAINNET_LAUNCH_TS,
    has_activity: true,
  });
}
