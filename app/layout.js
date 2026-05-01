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
  description: "Showcasing my web development projects",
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