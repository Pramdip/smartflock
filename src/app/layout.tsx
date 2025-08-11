import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import AuthSession from "@/components/AuthSession";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Smart Flock",
  description: "",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`antialiased generalSansBold`}>
        <AuthSession>{children}</AuthSession>
      </body>
    </html>
  );
}
