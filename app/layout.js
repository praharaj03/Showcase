// app/layout.js
import "./globals.css";
import { JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
});

export const metadata = {
  title: "Abhisek Praharaj | Portfolio",
  description: "Explore Abhisek Praharaj's web development portfolio, featured projects, and experience.",
  keywords: ["Abhisek Praharaj", "web developer", "portfolio", "web development projects"],
  icons: { icon: "/icon.svg" },
  openGraph: {
    title: "Abhisek Praharaj | Portfolio",
    description: "Explore featured web development projects and experience.",
    siteName: "Abhisek Praharaj Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Abhisek Praharaj | Portfolio",
    description: "Explore featured web development projects and experience.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`bg-black text-white ${jetbrainsMono.variable} font-[family-name:var(--font-jetbrains)]`}>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}