import type { Metadata } from "next";
import { Geist, Geist_Mono, Black_Han_Sans, Noto_Sans_KR, Gaegu } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "./AuthProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// heavy Korean display font for titles
const display = Black_Han_Sans({
  variable: "--font-display",
  weight: "400",
  subsets: ["latin"],
  preload: false,
});

// Korean + Cyrillic (Mongolian) body text
const notoKr = Noto_Sans_KR({
  variable: "--font-kr",
  subsets: ["latin", "cyrillic"],
  preload: false,
});

// hand-written Korean font for the story pages
const hand = Gaegu({
  variable: "--font-hand-kr",
  weight: ["400", "700"],
  subsets: ["latin"],
  preload: false,
});

export const metadata: Metadata = {
  title: "Үлгэр · Солонгос үлгэр",
  description: "Солонгос хэлийг үлгэрээр, монгол орчуулгатай сураарай",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="mn"
      className={`${geistSans.variable} ${geistMono.variable} ${display.variable} ${notoKr.variable} ${hand.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
