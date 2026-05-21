import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "CalcLoop | Calculator Rentals for Modern Campuses",
  description: "Premium university calculator rentals tied up with MS Ramaiah University.",
  keywords: ["calculator rental", "MS Ramaiah University", "student SaaS", "engineering calculator"],
  openGraph: {
    title: "CalcLoop",
    description: "Smart calculator rentals for modern campuses.",
    type: "website"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} bg-background antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
