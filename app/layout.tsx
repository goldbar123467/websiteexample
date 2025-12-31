import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Gerardo's Construction LLC | Indianapolis Siding & General Contracting",
  description:
    "Two generations of honest work. From Jalisco to Indianapolis, we bring family values and expert craftsmanship to every project. Specializing in vinyl siding, home renovations, and commercial construction. Se Habla Español.",
  keywords: [
    "Indianapolis siding",
    "vinyl siding Indiana",
    "Hispanic construction company",
    "family-owned contractor",
    "Indianapolis general contractor",
    "siding installation Indianapolis",
    "home renovation Indianapolis",
  ],
  authors: [{ name: "Gerardo's Construction LLC" }],
  openGraph: {
    title: "Gerardo's Construction LLC | Indianapolis Siding Experts",
    description:
      "Two generations of honest work. From Jalisco to Indianapolis. Specializing in vinyl siding and general contracting.",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
