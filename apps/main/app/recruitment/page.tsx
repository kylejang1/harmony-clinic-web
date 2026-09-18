import Link from "next/link";
import { SiteFooter } from "@harmony/ui";
import { BoardHeader } from "../../components/board-header";
import { fetchPublicBoards, getLocationLabel } from "../../lib/boards";

function formatDate(value: string | null, fallback: string) {
  return new Intl.DateTimeFormat("ko-KR", { year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(value ?? fallback));
}

export default async function RecruitmentPage() {
  const posts = await fetchPublicBoards("RECRUITMENT");

  return (
    <main className="boardPage">
      <BoardHeader />
      <section className="boardHero sectionShell">
        <p className="eyebrow">RECRUITMENT</p>
        <h1>치료사 구인구직</h1>
        <p>하모니 각 지점의 치료사 및 관련 직군 채용 공고를 안내합니다.</p>
      </section>

      <section className="boardList sectionShell">
        {posts.length ? posts.map((post) => (
          <Link className="boardListRow" href={`/recruitment/${post.id}`} key={post.id}>
            <div className="boardListMeta">
              <span>{getLocationLabel(post.location_id)}</span>
              <time>{formatDate(post.published_at, post.created_at)}</time>
            </div>
            <h2>{post.title}</h2>
            <p>{post.content.replace(/\s+/g, " ").slice(0, 150)}{post.content.length > 150 ? "…" : ""}</p>
            <span className="boardRowArrow">→</span>
          </Link>
        )) : (
          <div className="boardEmpty">
            <strong>현재 등록된 채용 공고가 없습니다.</strong>
            <p>새 채용 공고가 등록되면 이곳에 표시됩니다.</p>
          </div>
        )}
      </section>
      <SiteFooter />
    </main>
  );
}
