import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "이주영의 기여 지도",
  description: "기술이 아닌 기여로 말하는 개발자, 이주영의 대시보드",
  openGraph: {
    title: "이주영의 기여 지도",
    description: "기술이 아닌 기여로 말하는 개발자, 이주영의 대시보드",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full antialiased scroll-smooth">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
