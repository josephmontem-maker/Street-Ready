import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Street-Ready | Finance Modeling Training Platform",
  description: "Master finance modeling with hands-on Excel exercises. Build the skills you need to ace your investment banking, private equity, and consulting interviews.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
