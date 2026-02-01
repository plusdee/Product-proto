import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Product - あなたのビジネスを加速させる",
  description: "シンプルで強力なソリューションで、ビジネスの成長を実現します",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
