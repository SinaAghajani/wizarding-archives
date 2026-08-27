import type { Metadata } from "next";
import { Cinzel, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MagicParticles from "@/components/effects/MagicParticles";
import MagicCursor from "@/components/effects/MagicCursor";
import Fog from "@/components/effects/Fog";
import SmoothScroll from "@/components/effects/SmoothScroll";
import BackgroundMusic from "@/components/effects/BackgroundMusic";

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "The Wizarding Archives",
  description:
    "Explore a world of magic, legends, spells, houses and ancient wizarding secrets.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${cinzel.variable} ${cormorant.variable} antialiased`}>
        <SmoothScroll />
        <BackgroundMusic />

        <div className="fixed inset-0 z-9990 pointer-events-none">
          <MagicParticles />
          <Fog />
        </div>

        <MagicCursor />

        <Navbar />

        <main>{children}</main>

        <Footer />
      </body>
    </html>
  );
}
