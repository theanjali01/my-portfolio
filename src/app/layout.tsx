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
  metadataBase: new URL("https://anjalishrestha.com.np"),
  title: "Anjali Shrestha — Software Developer",
  description: "Software developer based in Nepal. Building web applications with React, Next.js, and modern technologies.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "Anjali Shrestha — Software Developer",
    description: "Software developer based in Nepal. Building web applications with React, Next.js, and modern technologies.",
    url: "https://anjalishrestha.com.np",
    siteName: "Anjali Shrestha",
    type: "website",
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-black`}
      >
        {children}
      </body>
    </html>
  );
}
