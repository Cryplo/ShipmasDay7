import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ReelCap — 2025 in Memes",
  description: "A quiet recap of the year through shared internet culture.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
