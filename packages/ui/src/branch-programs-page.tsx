import Link from "next/link";
import { LegalModalProvider } from "./legal-modal";
import { SiteFooter } from "./site-footer";
import { BranchHeader, BranchPageIntro, type BranchSiteConfig } from "./branch-site-shared";

export function BranchProgramsPage({ config }: { config: BranchSiteConfig }) {
  const programs = config.programs ?? [];
  return (
    <LegalModalProvider>
      <main className="branchSite branchSubpage">
        <BranchHeader config={config} />
        <BranchPageIntro eyebrow="PROGRAMS" title="이 지점에서 운영하는 프로그램" description="지점에서 실제 운영하는 치료·상담·검사 프로그램을 안내합니다." />
        <section className="branchProgramsPage contentShell">
          {programs.length ? <div className="branchProgramGrid detail">{programs.map((program, index) => (
            <article key={program.title}><span>{String(index + 1).padStart(2,"0")}</span><h3>{program.title}</h3><p>{program.summary}</p></article>
          ))}</div> : <p className="branchEmptyState">지점별 프로그램 정보를 준비 중입니다.</p>}
          <Link className="branchTextLink" href="/programs">하모니 전체 프로그램 상세 보기 →</Link>
        </section>
        <SiteFooter businessInfo={config.businessInfo ?? null} />
      </main>
    </LegalModalProvider>
  );
}
