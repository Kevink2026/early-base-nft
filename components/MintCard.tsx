"use client";

import { useState } from "react";
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from "wagmi";
import { parseAbi } from "viem";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, CheckCircle, ExternalLink } from "lucide-react";

interface MintCardProps {
  tierKey: string;
  tierName: string;
  days: number;
  tierColor: string;
}

// Simplified ERC-1155 ABI for minting
const NFT_ABI = parseAbi([
  "function mint(address to, uint256 tierId, uint256 amount, bytes data) external",
  "function balanceOf(address account, uint256 id) view returns (uint256)",
]);

// Tier ID mapping for the NFT contract
const TIER_IDS: Record<string, number> = {
  INSIDER_TRADER: 1,
  UNEMPLOYED_BASE_BRO: 2,
  SERIAL_BUTT_SNIFFER: 3,
  PART_TIME_AMAZON_DRIVER: 4,
  CHILLHOUSE_STAKER: 5,
};

export function MintCard({ tierKey, tierName, days, tierColor }: MintCardProps) {
  const { address, isConnected } = useAccount();
  const [isMinting, setIsMinting] = useState(false);

  const contractAddress = process.env.NEXT_PUBLIC_NFT_CONTRACT_ADDRESS as `0x${string}`;
  const chainId = Number(process.env.NEXT_PUBLIC_CHAIN_ID) || 84532;
  const isMainnet = chainId === 8453;

  const { data: hash, writeContract, error: writeError } = useWriteContract();

  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  });

  const tierId = TIER_IDS[tierKey] || 5;

  const handleMint = async () => {
    if (!address || !contractAddress) return;

    setIsMinting(true);
    try {
      writeContract({
        address: contractAddress,
        abi: NFT_ABI,
        functionName: "mint",
        args: [address, BigInt(tierId), BigInt(1), "0x"],
      });
    } catch {
      console.error("Mint error");
    } finally {
      setIsMinting(false);
    }
  };

  const explorerUrl = isMainnet
    ? `https://basescan.org/tx/${hash}`
    : `https://sepolia.basescan.org/tx/${hash}`;

  if (!contractAddress) {
    return (
      <Card className="border-dashed border-yellow-500/50 bg-yellow-500/5">
        <CardContent className="pt-6">
          <p className="text-center text-yellow-500 text-sm">
            NFT contract not deployed yet. Set NEXT_PUBLIC_NFT_CONTRACT_ADDRESS
            in your environment.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-10"
        style={{
          background: `linear-gradient(135deg, ${tierColor} 0%, transparent 70%)`,
        }}
      />

      <CardHeader className="relative z-10">
        <CardTitle className="text-center">Mint Your Tier NFT</CardTitle>
      </CardHeader>

      <CardContent className="relative z-10 space-y-4">
        {/* NFT Preview */}
        <div className="bg-white/5 rounded-xl p-6 text-center border border-white/10">
          <div className="text-5xl mb-3">🎖️</div>
          <h3 className="font-bold text-lg" style={{ color: tierColor }}>
            {tierName}
          </h3>
          <p className="text-sm text-gray-400 mt-1">
            {days} days after Base launch
          </p>
          <div className="mt-3 inline-block px-3 py-1 bg-white/10 rounded-full text-xs text-gray-300">
            ERC-1155 #{tierId}
          </div>
        </div>

        {/* Mint status */}
        {isSuccess && hash && (
          <div className="flex items-center justify-center gap-2 p-3 bg-green-500/20 rounded-lg border border-green-500/30">
            <CheckCircle className="w-5 h-5 text-green-500" />
            <span className="text-green-400 text-sm">NFT Minted Successfully!</span>
            <a
              href={explorerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-400 hover:text-green-300"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        )}

        {writeError && (
          <div className="p-3 bg-red-500/20 rounded-lg border border-red-500/30">
            <p className="text-red-400 text-sm text-center">
              Mint failed. Please try again.
            </p>
          </div>
        )}

        {/* Mint button */}
        <Button
          onClick={handleMint}
          disabled={!isConnected || isMinting || isConfirming || isSuccess}
          className="w-full"
          size="lg"
        >
          {isConfirming ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Confirming...
            </>
          ) : isMinting ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Minting...
            </>
          ) : isSuccess ? (
            <>
              <CheckCircle className="w-4 h-4 mr-2" />
              Minted!
            </>
          ) : (
            "Mint NFT"
          )}
        </Button>

        {!isMainnet && (
          <p className="text-xs text-center text-gray-500">
            Minting on Base Sepolia (testnet)
          </p>
        )}
      </CardContent>
    </Card>
  );
}
