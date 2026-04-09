// app/layout.js
import "./globals.css";
import { Analytics } from "@vercel/analytics/next"

export const metadata = {
  title: "Abhisek Praharaj | Portfolio",
  description: "Showcasing my web development projects",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-black text-white">
        {children}
        <Analytics />
      </body>
    </html>
  );
}