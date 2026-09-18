import Link from "next/link";
import { SiteFooter } from "@harmony/ui";
import { BoardHeader } from "../../components/board-header";

const items = [
  {
    no: "01",
    eyebrow: "NOTICE",
    title: "공지사항",
    description: "하모니 전체 공지와 강남·대전 지점별 안내를 확인합니다.",
    href: "/notices"
  },
  {
    no: "02",
    eyebrow: "1:1 INQUIRY",
    title: "1:1 문의",
    description: "비회원으로 문의를 등록하고 발급된 문의번호와 접근코드로 답변을 확인합니다.",
    href: "/inquiry"
  },
  {
    no: "03",
    eyebrow: "RECRUITMENT",
    title: "치료사 구인구직",
    description: "하모니 각 지점의 치료사 및 관련 직군 채용 공고를 확인합니다.",
    href: "/recruitment"
  }
];

export default function CommunityPage() {
  return (
    <main className="boardPage communityPage">
      <BoardHeader />
      <section className="communityHero sectionShell">
        <p className="eyebrow">COMMUNITY</p>
        <h1>하모니의 소식과<br />문의 창구를 한곳에서.</h1>
        <p>공지사항, 1:1 문의, 치료사 구인구직을 웹사이트에서 직접 확인하고 이용할 수 있습니다.</p>
      </section>

      <section className="communityGrid sectionShell">
        {items.map((item) => (
          <Link className="communityCard" href={item.href} key={item.href}>
            <span>{item.no}</span>
            <div>
              <p className="eyebrow">{item.eyebrow}</p>
              <h2>{item.title}</h2>
              <p>{item.description}</p>
            </div>
            <b>바로가기 →</b>
          </Link>
        ))}
      </section>
      <SiteFooter />
    </main>
  );
}
