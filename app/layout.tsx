import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dzaky Portfolio",
  description: "Portfolio informatika, data science, machine learning, dan web scraping."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}

