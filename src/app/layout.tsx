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
  title: "M Aakash Aamir | Full-Stack Developer",
  description:
    "Full-Stack and AI Developer from Toba Tek Singh, Pakistan. Building modern web applications with React, Next.js, Node.js, TypeScript, and AI-powered solutions.",
  keywords: [
    "Full-Stack Developer",
    "AI Developer",
    "React",
    "Next.js",
    "Node.js",
    "Pakistan",
  ],
  authors: [{ name: "M Aakash Aamir" }],
  openGraph: {
    title: "M Aakash Aamir | Full-Stack Developer",
    description:
      "Building modern web applications and AI-powered solutions.",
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
      className={`${geistSans.variable} ${geistMono.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-[#0a0f1a] text-slate-300 antialiased">
        {children}
      </body>
    </html>
  );
}
