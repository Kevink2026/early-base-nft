"use client";

import { useState, useEffect } from "react";
import { useAccount, useConnect, useDisconnect } from "wagmi";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { TierCard } from "@/components/TierCard";
import { ShareButtons } from "@/components/ShareButtons";
import { MintCard } from "@/components/MintCard";
import { getTierByDays } from "@/lib/constants";
import { Wallet, Loader2, LogOut, RefreshCw } from "lucide-react";

interface EarlyData {
  address: string;
  days: number;
  tier: string;
  tier_key: string;
  tier_emoji: string;
  tier_color: string;
  tier_description: string;
  first_activity_ts: number;
  first_activity_date: string;
  base_launch_ts: number;
  has_activity: boolean;
}

export default function Home() {
  const { address, isConnected } = useAccount();
  const { connect, connectors, isPending: isConnecting } = useConnect();
  const { disconnect } = useDisconnect();

  const [earlyData, setEarlyData] = useState<EarlyData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch early data when wallet connects
  useEffect(() => {
    if (isConnected && address) {
      fetchEarlyData(address);
    } else {
      setEarlyData(null);
      setError(null);
    }
  }, [isConnected, address]);

  const fetchEarlyData = async (walletAddress: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(`/api/early?address=${walletAddress}`);
      const data = await response.json();

      if (!response.ok) {
        if (response.status === 404) {
          setError("No Base activity found for this wallet. Start using Base to get your tier!");
        } else {
          setError(data.error || "Failed to fetch data");
        }
        return;
      }

      setEarlyData(data);
    } catch {
      setError("Failed to fetch your Base activity. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleConnect = () => {
    const connector = connectors[0];
    if (connector) {
      connect({ connector });
    }
  };

  const tier = earlyData ? getTierByDays(earlyData.days) : null;

  return (
    <main className="min-h-screen">
      {/* Header */}
      <header className="border-b border-white/10">
        <div className="max-w-lg mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#0052ff] flex items-center justify-center">
              <span className="text-white font-bold text-sm">B</span>
            </div>
            <span className="font-semibold">Early Base NFT</span>
          </div>

          {isConnected && address && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => disconnect()}
              className="text-gray-400 hover:text-white"
            >
              <LogOut className="w-4 h-4 mr-2" />
              {`${address.slice(0, 6)}…${address.slice(-4)}`}
            </Button>
          )}
        </div>
      </header>

      {/* Main content */}
      <div className="max-w-lg mx-auto px-4 py-8 space-y-6">
        {/* Hero section - shown when not connected */}
        {!isConnected && (
          <div className="text-center py-12 space-y-6">
            <div className="text-6xl mb-4">🟦</div>
            <h1 className="text-3xl font-bold">
              How Early Were You on Base?
            </h1>
            <p className="text-gray-400 max-w-md mx-auto">
              Connect your wallet to discover when you first used Base and claim your OG tier NFT.
            </p>

            <Button
              onClick={handleConnect}
              disabled={isConnecting}
              size="lg"
              className="mt-6"
            >
              {isConnecting ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Connecting...
                </>
              ) : (
                <>
                  <Wallet className="w-4 h-4 mr-2" />
                  Connect Wallet
                </>
              )}
            </Button>

            {/* Tier preview */}
            <div className="mt-12 grid grid-cols-5 gap-2 max-w-sm mx-auto">
              {[
                { emoji: "🏆", label: "0-30d" },
                { emoji: "😎", label: "31-90d" },
                { emoji: "👃", label: "91-180d" },
                { emoji: "📦", label: "181-360d" },
                { emoji: "🧘", label: "361d+" },
              ].map((t, i) => (
                <div
                  key={i}
                  className="text-center p-2 rounded-lg bg-white/5 border border-white/10"
                >
                  <div className="text-2xl">{t.emoji}</div>
                  <div className="text-xs text-gray-500 mt-1">{t.label}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Loading state */}
        {isConnected && isLoading && (
          <Card>
            <CardContent className="py-12 text-center">
              <Loader2 className="w-8 h-8 mx-auto animate-spin text-[#0052ff] mb-4" />
              <p className="text-gray-400">Fetching your Base activity...</p>
            </CardContent>
          </Card>
        )}

        {/* Error state */}
        {isConnected && error && !isLoading && (
          <Card className="border-yellow-500/30 bg-yellow-500/5">
            <CardContent className="py-8 text-center space-y-4">
              <div className="text-4xl">🔍</div>
              <p className="text-yellow-400">{error}</p>
              <Button
                onClick={() => address && fetchEarlyData(address)}
                variant="outline"
                size="sm"
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                Try Again
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Results */}
        {isConnected && earlyData && tier && !isLoading && (
          <div className="space-y-6">
            {/* Tier Card */}
            <TierCard
              tier={tier}
              days={earlyData.days}
              address={earlyData.address}
              firstActivityDate={earlyData.first_activity_date}
            />

            {/* Share section */}
            <div className="space-y-3">
              <h3 className="font-semibold text-center">Share Your Status</h3>
              <ShareButtons
                tier={earlyData.tier}
                days={earlyData.days}
                address={earlyData.address}
              />
            </div>

            {/* Mint section */}
            <MintCard
              tierKey={earlyData.tier_key}
              tierName={earlyData.tier}
              days={earlyData.days}
              tierColor={earlyData.tier_color}
            />
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="border-t border-white/10 mt-12">
        <div className="max-w-lg mx-auto px-4 py-6 text-center">
          <p className="text-sm text-gray-500">
            Built on Base • Powered by MiniKit
          </p>
        </div>
      </footer>
    </main>
  );
}
