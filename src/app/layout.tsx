import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import { Analytics } from '@vercel/analytics/next';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Meaningful Innovations | AI Solutions & Research",
  description: "Pioneering AI solutions and research organization developing cutting-edge technologies including Docbot, our advanced document processing system. Founded by industry experts in AI and machine learning.",
  keywords: "AI research, artificial intelligence, machine learning, document processing, Docbot, Meaningful Innovations, Glen Brauer, Josh Randall, Amit Bhattacharya",
  authors: [
    { name: "Glen Brauer" },
    { name: "Josh Randall" },
    { name: "Amit Bhattacharya" }
  ],
  openGraph: {
    title: "Meaningful Innovations | AI Solutions & Research",
    description: "Pioneering AI solutions and research organization developing cutting-edge technologies for document processing and analysis.",
    type: "website",
    siteName: "Meaningful Innovations",
  },
  robots: {
    index: true,
    follow: true,
  },
  twitter: {
    card: "summary_large_image",
    title: "Meaningful Innovations | AI Solutions & Research",
    description: "Pioneering AI solutions and research organization developing cutting-edge technologies.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased max-w-[100vw] overflow-x-none`}
      >
        <Providers>{children}</Providers>
        <Analytics />
      </body>
    </html>
  );
}
