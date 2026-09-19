import type { Metadata } from "next";
import { PremiumMotion } from "@harmony/ui";
import "@harmony/ui/branch.css";

export const metadata: Metadata = {
  title: "하모니 발달클리닉 daejeon",
  description: "하모니 발달클리닉 지점 안내",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ko"><body>{children}<PremiumMotion /></body></html>;
}
