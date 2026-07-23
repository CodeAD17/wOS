import type { Metadata } from "next";
import { Inter, IBM_Plex_Mono } from "next/font/google";
import "material-symbols/outlined.css";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "wOS — Webovens Operating System",
  description: "The intelligent engineering canvas that transforms chaotic client projects into structured, AI-assisted architecture. Discover, Architect, Engineer, Deliver.",
  keywords: ["wOS", "WebOvens", "engineering OS", "AI architecture", "software delivery", "project canvas"],
  openGraph: {
    title: "wOS — Webovens Operating System",
    description: "Engineered for Complexity. Built for Clarity. Designed for Trust.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${ibmPlexMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-background text-on-surface font-body antialiased selection:bg-primary/20 selection:text-primary">
        {children}
      </body>
    </html>
  );
}
