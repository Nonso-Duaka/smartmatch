import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SmartMatch - Bridging Health Gaps for Sustainable Healthcare Access",
  description:
    "Connect with healthcare specialists, access clinical trials, and request lab tests based on your unique medical profile.",
  keywords: [
    "healthcare",
    "medical specialists",
    "clinical trials",
    "lab tests",
    "health matching",
    "healthcare access",
    "medical profile",
  ],
  authors: [{ name: "SmartMatch" }],
  openGraph: {
    title: "SmartMatch - Healthcare Access Made Easy",
    description:
      "Connect with specialists, trials, and labs based on your medical profile",
    type: "website",
    images: ["/images/logo.jpeg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "SmartMatch - Healthcare Access Made Easy",
    description:
      "Connect with specialists, trials, and labs based on your medical profile",
    images: ["/images/logo.jpeg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
