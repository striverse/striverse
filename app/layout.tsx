import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./landing-refresh.css";
import "./striverse-hybrid.css";
import { Toaster } from "react-hot-toast";
import ThemeRotator from "@/components/ThemeRotator";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "STRIVERSE — Strive. Grow. Belong.",
  description: "Explore the STRIVERSE Web3 ecosystem and official STV token information.",
  manifest: "/app-manifest.webmanifest",
  icons: { icon: "/striverse-new-logo.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased striverse-app-shell`}>
        <ThemeRotator />
        {children}
        <Toaster position="top-right" reverseOrder={false} gutter={10} toastOptions={{
          duration: 3000,
          style: { background: "#11120f", color: "#f5f1e8", border: "1px solid rgba(216,180,94,.25)", borderRadius: "14px", padding: "14px 18px", fontSize: "14px" },
          success: { iconTheme: { primary: "#d8b45e", secondary: "#11120f" } },
          error: { iconTheme: { primary: "#ef7770", secondary: "#11120f" } },
        }} />
      </body>
    </html>
  );
}
