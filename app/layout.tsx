import type { Metadata } from "next";
import { DM_Sans, Syne } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  title:
    "HVS Construction Materials Pvt Ltd | Independent Highway & Infrastructure · Manipur",
  description:
    "HVS Construction Materials — independent infrastructure company from Manipur since 1996. Highway engineering, EPC execution, road & bridge construction, machinery, and Northeast India connectivity.",
  keywords: [
    "HVS Construction",
    "infrastructure Manipur",
    "highway contractor Northeast India",
    "EPC construction",
    "bridge construction Imphal",
    "independent construction company",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${syne.variable}`}>
      <body className="min-h-screen overflow-x-hidden antialiased">
        {children}
      </body>
    </html>
  );
}
