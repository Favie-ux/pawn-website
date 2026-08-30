import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PAWGCoin - Launching Soon",
  description: "The thickest, most robust memecoin on the block. Join the PAWGCoin community today.",
  openGraph: {
    title: "PAWGCoin - Launching Soon",
    description: "The thickest, most robust memecoin on the block. Join the PAWGCoin community today.",
    url: "https://pawgcoin.com",
    siteName: "PAWGCoin",
    images: [
      {
        url: "/opengraph-image.png",
        width: 800,
        height: 800,
        alt: "PAWGCoin Gold Coin",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PAWGCoin - Launching Soon",
    description: "The thickest, most robust memecoin on the block. Join the PAWGCoin community today.",
    images: ["/opengraph-image.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
