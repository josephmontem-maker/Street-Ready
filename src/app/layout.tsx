import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Street Ready - Finance Training Platform",
  description:
    "Master Excel and financial modeling with hands-on practice, real-world case studies, and automated feedback. Get street ready for your finance career.",
  keywords: [
    "finance training",
    "Excel modeling",
    "financial modeling",
    "investment banking",
    "DCF",
    "valuation",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
