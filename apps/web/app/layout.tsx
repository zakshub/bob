import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bob Studio",
  description: "AI cinematic web experience builder."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

