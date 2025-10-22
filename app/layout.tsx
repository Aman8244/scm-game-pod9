import type { Metadata } from "next";
// FIX: Add React import to resolve React namespace error.
import React from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "SCM Game Bot",
  description: "An AI-powered text bot that teaches Supply Chain Management (SCM) in an easy and interactive way.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-brand-light">{children}</body>
    </html>
  );
}