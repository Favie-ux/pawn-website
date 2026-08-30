import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PAWGCoin - Launching Soon",
  description: "The most robust memecoin on the block. Join the PAWGCoin community today.",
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
