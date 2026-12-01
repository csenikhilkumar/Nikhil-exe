import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "NIKHIL.EXE — Nikhil Kumar | Software Engineer & Developer",
  description:
    "Interactive digital engineering workspace of Nikhil Kumar, a software developer from Rajasthan, India building full-stack web applications, backend systems, and exploring Web3.",
  keywords: [
    "Nikhil Kumar",
    "NIKHIL.EXE",
    "Software Engineer",
    "Full-Stack Developer",
    "Backend Engineering",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Solana",
    "Web3",
    "Rajasthan India",
  ],
  authors: [{ name: "Nikhil Kumar", url: "https://github.com/csenikhilkumar" }],
  openGraph: {
    title: "NIKHIL.EXE — Digital Engineering Environment",
    description:
      "Building digital products. Understanding systems. Solving problems.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0B0D0B",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full bg-[#0B0D0B] text-[#F0F2EB] selection:bg-[#B7F77A]/20 selection:text-[#F0F2EB]">
        {children}
      </body>
    </html>
  );
}
