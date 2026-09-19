import { SiteFooter } from "@harmony/ui";
import { BoardHeader, type CommunityLocation } from "../../components/board-header";
import { InquiryBoard } from "./inquiry-board";

function parseLocation(value?: string): CommunityLocation | undefined {
  return value === "gangnam" || value === "daejeon" ? value : undefined;
}

export default async function InquiryPage({
  searchParams
}: {
  searchParams: Promise<{ location?: string }>;
}) {
  const params = await searchParams;
  const location = parseLocation(params.location);

  return (
    <main className="boardPage">
      <BoardHeader active="inquiry" location={location} />
      <section className="boardHero sectionShell">
        <p className="eyebrow">1:1 INQUIRY</p>
        <h1>1:1 문의</h1>
        <p>문의 내용을 남기면 관리자가 확인 후 입력한 이메일 주소로 회신합니다.</p>
      </section>
      <InquiryBoard defaultLocation={location} />
      <SiteFooter />
    </main>
  );
}
