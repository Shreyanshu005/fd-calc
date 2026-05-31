import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "FD Calculator - Fixed Deposit Investment Calculator",
  description:
    "Estimates how much your fixed deposit investment will grow over time. Calculate maturity amount and interest earned.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
