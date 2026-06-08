import type { Metadata } from "next";
import {
  Playfair_Display,
  Inter,
} from "next/font/google";

import "./globals.css";

// ✅ Components
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import Notification from "@/components/notification";

// ✅ Fonts
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "DoughOnTheGo",
  description: "Fresh artisan pizzas delivered fast",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} h-full scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-[#FFF8F2] text-[#1A5632] font-[var(--font-inter)] antialiased">
        
        {/* Top notification */}
        <Notification />

        {/* Navbar */}
        <Navbar />

        {/* Main Content */}
        <main className="grow">
          {children}
        </main>

        {/* Footer */}
        <Footer />

      </body>
    </html>
  );
}