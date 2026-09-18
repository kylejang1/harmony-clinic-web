import { LegalModalProvider } from "./legal-modal";
import { SiteFooter } from "./site-footer";
import { BranchHeader, BranchPageIntro, type BranchSiteConfig } from "./branch-site-shared";

export function BranchEventsPage({ config }: { config: BranchSiteConfig }) {
  const events = config.events ?? [];
  return (
    <LegalModalProvider>
      <main className="branchSite branchSubpage">
        <BranchHeader config={config} />
        <BranchPageIntro eyebrow="EVENT & NEWS" title={`${config.name}의 새로운 소식`} description="모집 프로그램, 행사와 지점 소식을 이 지점에서 독립적으로 관리합니다." />
        <section className="branchEventsPage contentShell">
          {events.length ? <div className="eventList">{events.map((event) => (
            <article key={event.title}><span>{event.label}</span><div><h3>{event.title}</h3><p>{event.summary}</p></div><time>{event.period}</time></article>
          ))}</div> : <p className="branchEmptyState">현재 등록된 이벤트가 없습니다.</p>}
        </section>
        <SiteFooter businessInfo={config.businessInfo ?? null} />
      </main>
    </LegalModalProvider>
  );
}
