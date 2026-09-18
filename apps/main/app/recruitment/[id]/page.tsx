import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter } from "@harmony/ui";
import { BoardHeader } from "../../../components/board-header";
import { fetchPublicBoard, getLocationLabel } from "../../../lib/boards";

export default async function RecruitmentDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const post = await fetchPublicBoard(id, "RECRUITMENT");
  if (!post) notFound();

  const date = new Intl.DateTimeFormat("ko-KR", { year: "numeric", month: "long", day: "numeric" }).format(new Date(post.published_at ?? post.created_at));

  return (
    <main className="boardPage">
      <BoardHeader />
      <article className="boardDetail sectionShell">
        <div className="boardDetailMeta">
          <span>{getLocationLabel(post.location_id)}</span>
          <time>{date}</time>
        </div>
        <h1>{post.title}</h1>
        <div className="boardDetailBody">
          {post.content.split("\n").map((line, index) => line ? <p key={index}>{line}</p> : <br key={index} />)}
        </div>
        <Link className="boardBackLink" href="/recruitment">← 구인구직 목록</Link>
      </article>
      <SiteFooter />
    </main>
  );
}
