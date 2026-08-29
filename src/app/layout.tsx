import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const printSans = localFont({
  src: "../../public/fonts/FAIRE-PrintSans-Regular.woff2",
  variable: "--font-print-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rachel Shin",
  description: "Portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${printSans.variable} antialiased`}>{children}</body>
    </html>
  );
}
