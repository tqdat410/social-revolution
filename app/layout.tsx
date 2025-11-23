import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CÁCH MẠNG XÃ HỘI",
  description: "Cách Mạng Xã Hội - Vẽ Nên Các Hình Thái Kinh Tế Xã Hội",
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
