import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "BusinessHub — Your business, connected",
  description: "A connected workspace for customers, bookings, tasks and your marketplace."
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
