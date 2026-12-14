import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import CartProvider from "@/components/CartProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Loader from "@/components/Loader";
const display = Playfair_Display({ subsets: ["latin"], variable: "--font-display" });
const body = Inter({ subsets: ["latin"], variable: "--font-body" });
export const metadata: Metadata = { title: { default: "RELAX BAKERY – Freshly Baked. Beautifully Made.", template: "%s | RELAX BAKERY" },
  description: "Handcrafted cakes, pastries, breads and treats at RELAX BAKERY, Ashok Nagar, Velacherry, Chennai." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={`${display.variable} ${body.variable}`}><body><CartProvider><Loader /><Header /><main>{children}</main><Footer /></CartProvider></body></html>;
}
