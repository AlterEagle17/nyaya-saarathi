import type { Metadata } from "next";
import { Inter, Manrope, Noto_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const notoSans = Noto_Sans({
  subsets: ["latin", "devanagari"],
  variable: "--font-noto-sans",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Nyaya Saarathi — Legal Assistance, Made Easier to Navigate",
    template: "%s | Nyaya Saarathi",
  },
  description:
    "An Indian legal-assistance platform preview for general legal information, advocate discovery, and organized matter workflows.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${notoSans.variable} ${manrope.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-light-background text-light-on-background dark:bg-dark-background dark:text-dark-on-background font-body antialiased">
        {children}
      </body>
    </html>
  );
}
