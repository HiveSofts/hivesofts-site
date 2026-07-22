import type { Metadata } from "next";
import "../styles/globals.css";

const geistSans = { variable: "--font-geist-sans" };
const geistMono = { variable: "--font-geist-mono" };

export const metadata: Metadata = {
  title: "HiveSofts — Local Dev, Done Right",
  description:
    "HiveSofts builds powerful desktop tools for developers. Hive gives you instant .test domains for Laravel, Next.js, Node.js and more — zero config, full control.",
  keywords: [
    "local development",
    "developer tools",
    "Laravel",
    "Next.js",
    "Node.js",
    "desktop app",
    "HiveSofts",
    "Hive",
  ],
  authors: [{ name: "HiveSofts" }],
  creator: "HiveSofts",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://hivesofts.com",
    title: "HiveSofts — Local Dev, Done Right",
    description:
      "Cross-platform desktop tools for modern web development. Add any project and get a clean .test domain instantly.",
    siteName: "HiveSofts",
  },
  twitter: {
    card: "summary_large_image",
    title: "HiveSofts — Local Dev, Done Right",
    description: "Cross-platform desktop tools for modern web development.",
    creator: "@hivesofts",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans bg-zinc-950 text-zinc-50 antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
