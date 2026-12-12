import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BusinessHub — Run your business in one place",
  description: "A simpler way to manage customers, bookings and daily work."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
