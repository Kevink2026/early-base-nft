"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Share2, Copy, Check, Twitter } from "lucide-react";

interface ShareButtonsProps {
  tier: string;
  days: number;
  address: string;
}

export function ShareButtons({ tier, days, address }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);

  const caption = `I'm ${tier} 🟦 First Base activity: ${days} days after launch. Check yours in Base App`;
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || "https://earlybase.app";

  // Generate OG image URL
  const ogImageUrl = `${appUrl}/api/og-image?tier=${encodeURIComponent(tier)}&days=${days}&address=${address}`;

  // X (Twitter) share intent
  const shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(caption)}&url=${encodeURIComponent(appUrl)}`;

  const handleCopyCaption = async () => {
    try {
      await navigator.clipboard.writeText(caption);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      console.error("Failed to copy caption");
    }
  };

  const handleShareX = () => {
    window.open(shareUrl, "_blank", "noopener,noreferrer,width=600,height=400");
  };

  return (
    <div className="space-y-3">
      {/* Preview of OG image */}
      <div className="relative rounded-lg overflow-hidden border border-white/10 mb-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={ogImageUrl}
          alt="Share preview"
          className="w-full h-auto"
          loading="lazy"
        />
      </div>

      <div className="flex gap-3">
        {/* Share on X button */}
        <Button
          onClick={handleShareX}
          className="flex-1 bg-black border border-white/20 hover:bg-white/10"
        >
          <Twitter className="w-4 h-4 mr-2" />
          Share on X
        </Button>

        {/* Copy caption button */}
        <Button
          onClick={handleCopyCaption}
          variant="outline"
          className="flex-1"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 mr-2 text-green-500" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="w-4 h-4 mr-2" />
              Copy Caption
            </>
          )}
        </Button>
      </div>

      {/* Caption preview */}
      <div className="p-3 bg-white/5 rounded-lg border border-white/10">
        <p className="text-sm text-gray-300">{caption}</p>
      </div>
    </div>
  );
}
