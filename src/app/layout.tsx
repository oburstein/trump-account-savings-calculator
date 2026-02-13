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
  title: "Trump Account Calculator | Project Your Child's Savings Growth",
  description:
    "Calculate potential returns on Trump Account investments. See how the $1,000 Treasury seed and annual contributions could grow tax-deferred in S&P 500 index funds.",
  openGraph: {
    title: "Trump Account Calculator",
    description:
      "See how your child's Trump Account could grow over time with tax-deferred S&P 500 investing.",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
  keywords: [
    "Trump Account",
    "Trump Account calculator",
    "baby savings account",
    "Treasury seed contribution",
    "tax-deferred savings",
    "530A account",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-slate-50`}
      >
        {children}
      </body>
    </html>
  );
}
