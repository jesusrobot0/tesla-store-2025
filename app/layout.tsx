import { TitleFont } from "@/config/fonts";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tesla Shop",
  description: "Tesla Shop - The best Tesla products",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${TitleFont.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
