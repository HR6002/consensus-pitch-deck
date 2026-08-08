import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, STIX_Two_Text } from "next/font/google";
import "./globals.css";

const stix = STIX_Two_Text({
  variable: "--font-stix",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://invest.consensus.solar"),
  title: "Consensus — An Instrument for Human Judgment",
  description:
    "Consensus is a social prediction market that never pays anyone out — and therefore records something no exchange, pollster or survey has ever been able to: what real people, inside real social graphs, believed about the future, how strongly, and whether they were right.",
  applicationName: "Consensus Investor Deck",
  robots: { index: false, follow: false },
  openGraph: {
    title: "Consensus — An Instrument for Human Judgment",
    description:
      "The dataset only Consensus can generate. Seed round materials.",
    url: "https://invest.consensus.solar",
    siteName: "Consensus",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${stix.variable} ${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="bg-bg text-fg">{children}</body>
    </html>
  );
}
