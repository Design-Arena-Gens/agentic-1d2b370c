import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CapitalFlow ERP — Passive Income OS",
  description: "Cyber-terminal strategist for stacking passive income streams."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-terminal-background text-terminal-text">
        <div className="min-h-screen bg-terminal-background">
          {children}
        </div>
      </body>
    </html>
  );
}
