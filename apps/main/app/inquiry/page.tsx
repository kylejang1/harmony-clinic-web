import { SiteFooter } from "@harmony/ui";
import { BoardHeader } from "../../components/board-header";
import { InquiryBoard } from "./inquiry-board";

export default function InquiryPage() {
  return (
    <main className="boardPage">
      <BoardHeader />
      <section className="boardHero sectionShell">
        <p className="eyebrow">1:1 INQUIRY</p>
        <h1>1:1 문의</h1>
        <p>지점을 선택해 문의를 남기고, 발급된 문의번호와 접근코드로 답변을 확인할 수 있습니다.</p>
      </section>
      <InquiryBoard />
      <SiteFooter />
    </main>
  );
}
