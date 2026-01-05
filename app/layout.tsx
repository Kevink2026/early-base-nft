import type { Metadata } from "next";
import { Providers } from "./providers";
import "./globals.css";
import "@coinbase/onchainkit/styles.css";

export const metadata: Metadata = {
  title: "Early Base NFT - Check Your Base OG Status",
  description: "Discover when you first used Base and mint your tier NFT",
  openGraph: {
    title: "Early Base NFT",
    description: "Check your Base OG status and mint your tier NFT",
    images: ["/og-default.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen bg-[#0a0a0a]">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
