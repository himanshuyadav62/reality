import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Newsreader } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getAllTopics, getDatasetManifest } from "@/lib/load-data";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "REALITY — What You See vs. What It Costs",
    template: "%s | REALITY",
  },
  description:
    "An interactive open-data archive revealing the documented animal, human, and environmental realities behind everyday food, fashion, tech, and plastics.",
  openGraph: {
    title: "REALITY — What You See vs. What It Costs",
    description:
      "Lift the curtain on everyday products with verified primary datasets from UN FAO, ILO/UNICEF, OECD, IEA, UNEP, and Our World in Data.",
    type: "website",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [topics, manifest] = await Promise.all([
    getAllTopics(),
    getDatasetManifest(),
  ]);

  return (
    <html
      lang="en"
      className={`${inter.variable} ${newsreader.variable} ${jetbrainsMono.variable}`}
    >
      <body className="flex min-h-screen flex-col">
        <SiteHeader
          topicCount={topics.length}
          datasetCount={manifest.datasets.length}
        />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <Analytics />
      </body>
    </html>
  );
}
