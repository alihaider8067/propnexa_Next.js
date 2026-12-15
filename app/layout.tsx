import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PropNexa",
  description:
    "PropNexa is a modern property management platform that makes it easy to explore, " +
    "manage, and discover properties with a seamless and user-friendly experience.",
  icons: {
    icon: "/logo.svg",
  },
};

export default function RootLayout({
  children,

}: {
  children: React.ReactNode;
  
}) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}

      </body>
    </html>
  );
}