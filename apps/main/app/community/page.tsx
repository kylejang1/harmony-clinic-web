import Link from "next/link";
import { SiteFooter } from "@harmony/ui";
import { BoardHeader, type CommunityLocation } from "../../components/board-header";

function parseLocation(value?: string): CommunityLocation | undefined {
  return value === "gangnam" || value === "daejeon" ? value : undefined;
}

function withLocation(path: string, location?: CommunityLocation) {
  return location ? `${path}?location=${location}` : path;
}

const items = [
  {
    no: "01",
    eyebrow: "NOTICE",
    title: "공지사항",
    description: "하모니 전체 공지와 각 지점의 안내를 확인합니다.",
    path: "/notices"
  },
  {
    no: "02",
    eyebrow: "EVENT",
    title: "이벤트",
    description: "진행 중인 프로그램 모집, 행사와 이벤트를 확인합니다.",
    path: "/events"
  },
  {
    no: "03",
    eyebrow: "1:1 INQUIRY",
    title: "1:1 문의",
    description: "문의 내용을 남기면 관리자가 확인 후 입력한 이메일로 회신합니다.",
    path: "/inquiry"
  }
];

export default async function CommunityPage({
  searchParams
}: {
  searchParams: Promise<{ location?: string }>;
}) {
  const params = await searchParams;
  const location = parseLocation(params.location);
  const locationName = location === "gangnam" ? "강남 본점" : location === "daejeon" ? "대전 유성점" : null;

  return (
    <main className="boardPage communityPage">
      <BoardHeader location={location} />
      <section className="communityHero sectionShell">
        <div>
          <p className="eyebrow">COMMUNITY</p>
          <h1>{locationName ? <>{locationName}의<br />커뮤니티</> : <>하모니의 소식과<br />문의 창구를 한곳에서.</>}</h1>
        </div>
        <p>공지사항과 진행 중인 이벤트를 확인하고, 필요한 상담은 1:1 문의로 남겨주세요.</p>
      </section>

      <section className="communityGrid sectionShell">
        {items.map((item) => (
          <Link className="communityCard" href={withLocation(item.path, location)} key={item.path}>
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
