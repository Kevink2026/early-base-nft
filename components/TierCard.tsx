"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Tier } from "@/lib/constants";

interface TierCardProps {
  tier: Tier;
  days: number;
  address: string;
  firstActivityDate: string;
}

export function TierCard({
  tier,
  days,
  address,
  firstActivityDate,
}: TierCardProps) {
  const formattedAddress = `${address.slice(0, 6)}…${address.slice(-4)}`;
  const formattedDate = new Date(firstActivityDate).toLocaleDateString(
    "en-US",
    {
      year: "numeric",
      month: "short",
      day: "numeric",
    }
  );

  return (
    <Card className="relative overflow-hidden">
      {/* Gradient background based on tier */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          background: `radial-gradient(circle at 50% 0%, ${tier.color} 0%, transparent 70%)`,
        }}
      />

      <CardContent className="relative z-10 pt-8 pb-8 text-center">
        {/* Tier emoji */}
        <div className="text-7xl mb-4">{tier.emoji}</div>

        {/* Tier name */}
        <h2
          className="text-3xl font-bold mb-2"
          style={{ color: tier.color }}
        >
          {tier.name}
        </h2>

        {/* Tier description */}
        <p className="text-gray-400 mb-6">{tier.description}</p>

        {/* Stats */}
        <div className="space-y-3 text-sm">
          <div className="flex justify-between items-center py-2 px-4 bg-white/5 rounded-lg">
            <span className="text-gray-400">Days after launch</span>
            <span className="font-mono font-semibold text-white">{days}</span>
          </div>

          <div className="flex justify-between items-center py-2 px-4 bg-white/5 rounded-lg">
            <span className="text-gray-400">First activity</span>
            <span className="font-mono text-white">{formattedDate}</span>
          </div>

          <div className="flex justify-between items-center py-2 px-4 bg-white/5 rounded-lg">
            <span className="text-gray-400">Wallet</span>
            <span className="font-mono text-white">{formattedAddress}</span>
          </div>
        </div>

        {/* Note about data */}
        <p className="text-xs text-gray-500 mt-6">
          First recorded Base activity was {days} days after launch.
        </p>
      </CardContent>
    </Card>
  );
}
