import "./globals.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "AquaFlow Pro | Industrial Water Pump Solutions",
  description:
    "Discover AquaFlow Pro, the smart, efficient, and durable industrial water pump designed to keep your operations running at peak performance."
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
