import type { Metadata } from "next";
import "./globals.css";
import "./restored.css";

export const metadata: Metadata = {
  title: "하모니 발달클리닉 | Harmony Clinic",
  description: "아이부터 청소년, 성인까지 모든 성장의 여정을 함께하는 하모니 발달클리닉",
  applicationName: "하모니 발달클리닉",
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: "하모니 발달클리닉",
    title: "하모니 발달클리닉 | Harmony Clinic",
    description: "아이부터 청소년, 성인까지 모든 성장의 여정을 함께하는 하모니 발달클리닉",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ko"><body>{children}</body></html>;
}
