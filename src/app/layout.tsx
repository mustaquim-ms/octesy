import Cursor from "@/components/ui/Cursor";
import Navbar from "@/components/ui/Navbar";
import PageLoader from "@/components/ui/PageLoader";
import ScrollToTop from "@/components/ui/ScrollToTop"; // Import the new button
import SystemHUD from "@/components/ui/SystemHUD";
import type { Metadata } from "next";
import { Antonio, Inter } from "next/font/google";
import "./globals.css";

// 1. FONT CONFIGURATION
const antonio = Antonio({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["400", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

// 2. METADATA CONFIGURATION
export const metadata: Metadata = {
  title: "Octesy | Engineering Digital Intelligence",
  description: "Next-gen software architectures for the modern world.",
};

// 3. SINGLE ROOT LAYOUT DEFINITION
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
      <body
        className={`${antonio.variable} ${inter.variable} antialiased bg-white font-body overflow-x-hidden`}
      >
        {/* ATMOSPHERIC LAYER: ENGINEERING SCANLINE */}
        <div className="scanline" />

        {/* SYSTEM OVERLAYS */}
        <SystemHUD />
        <ScrollToTop />

        {/* BOOT-UP SEQUENCE (Z-INDEX 99999) */}
        <PageLoader />

        {/* COMMAND HUB (NAVBAR) */}
        <Navbar />

        {/* SYSTEM CONTENT */}
        {children}
        <Cursor />
      </body>
    </html>
  );
}
