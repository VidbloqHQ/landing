import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VidBloq - Monetize Your Live Streams",
  description: "Transform video calls into revenue streams with blockchain-powered tipping, betting markets, and contests.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
