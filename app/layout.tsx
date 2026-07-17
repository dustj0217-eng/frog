import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"), // 배포 후 실제 주소로 교체

  title: {
    default: "딸깍",
    template: "%s | 딸깍",
  },

  description:
    "내 인생에 걸린 디버프를 알아보자",

  applicationName: "딸깍",

  manifest: "/manifest.webmanifest",

  icons: {
    icon: "/images/로고.png",
    shortcut: "/images/로고.png",
    apple: "/images/로고.png",
  },

  appleWebApp: {
    capable: true,
    title: "딸깍",
    statusBarStyle: "default",
  },

  formatDetection: {
    telephone: false,
  },

  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: "딸깍",
    title: "딸깍",
    description: "너, 인생 손해 보는 디버프 있지 않아?",
    images: [
      {
        url: "/images/로고.png",
        width: 512,
        height: 512,
        alt: "딸깍 개구리 로고",
      },
    ],
  },

  twitter: {
    card: "summary",
    title: "딸깍",
    description: "너, 인생 손해 보는 디버프 있지 않아?",
    images: ["/images/로고.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,

  themeColor: "#25CC20",

  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}