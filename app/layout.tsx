import type { Metadata } from "next";
import { Chakra_Petch, Pixelify_Sans } from "next/font/google";
import { site } from "../lib/site";
import "./globals.css";

const display = Pixelify_Sans({ subsets: ["latin"], variable: "--display" });
// Drawn in Bangkok, where the story starts, with square-cut corners.
const body = Chakra_Petch({ subsets: ["latin"], weight: ["400", "600"], variable: "--body" });

const description = "The history of the Jungle SMP and Richville, a Minecraft community from Bangkok, told in 18 seasons.";
export const metadata: Metadata = {
  title: "Jungle SMP: the history",
  description,
  ...(site.url && { metadataBase: new URL(site.url) }),
  openGraph: { title: "Jungle SMP: the history", description, type: "website" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
