import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Social Revolution",
  description: "Social Revolution Game",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
