import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Inequality Explained — research on income inequality, sourced",
  description:
    "Income inequality research for citizens, researchers, and educators. Every claim sourced, every citation count verified, no policy positions.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="flex min-h-screen flex-col font-sans">
        <Header />
        <main id="main" className="flex-1" data-pagefind-body>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
