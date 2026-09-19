import { Suspense } from "react";
import type { Metadata } from "next";
import { PremiumMotion, WebsitePopupHost, type WebsitePopupItem } from "@harmony/ui";
import { fetchPublicBoards, getBoardPlacement, getEventMetadata, getEventPopupMetadata, isEventPopupActive } from "../lib/boards";
import { websiteHtmlToText } from "../lib/public-html";
import "./styles/base.css";
import "./styles/header.css";
import "./styles/home.css";
import "./styles/programs.css";
import "./styles/branches.css";
import "./styles/community.css";
import "./styles/footer.css";
import "./styles/popup.css";
import "./styles/motion-lab.css";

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

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const rows = await fetchPublicBoards("EVENT").catch(() => []);
  const popups: WebsitePopupItem[] = rows
    .filter((row) => isEventPopupActive(row))
    .map((row) => {
      const event = getEventMetadata(row);
      const popup = getEventPopupMetadata(row);
      const summary = websiteHtmlToText(row.content);

      return {
        id: row.id,
        placement: getBoardPlacement(row.location_id),
        title: row.title,
        content: summary.length > 180 ? `${summary.slice(0, 180)}…` : summary,
        imageUrl: event.imageUrl,
        ctaLabel: "자세히 보기",
        ctaHref: `/events/${row.id}`,
        targetPaths: popup.targetPaths,
        dismissDays: popup.dismissDays,
        priority: popup.priority,
      };
    });

  return (
    <html lang="ko">
      <body>
        {children}
        <PremiumMotion />
        <Suspense fallback={null}><WebsitePopupHost popups={popups} /></Suspense>
      </body>
    </html>
  );
}
