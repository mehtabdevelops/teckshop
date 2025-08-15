import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Providers from "@/components/Providers";
import Navbar from "@/components/Navbar";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata = {
  title: "Techstore",
  description: "Electronics catalog",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-gradient-to-br from-gray-950 via-black to-gray-900 text-white`}
      >
        <Providers>
          {/* Navbar styled similar to product page header */}
          <div className="bg-gradient-to-r from-purple-800 via-pink-700 to-red-600 shadow-lg border-b border-purple-500/30">
            <Navbar />
          </div>

          {/* Main container styled like product page */}
          <main className="max-w-7xl mx-auto p-4">
            <div className="rounded-2xl p-4 md:p-6 bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 border border-purple-600/30 shadow-2xl">
              {children}
            </div>
          </main>
        </Providers>
      </body>
    </html>
  );
}
