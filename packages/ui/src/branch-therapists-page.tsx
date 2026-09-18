import { LegalModalProvider } from "./legal-modal";
import { SiteFooter } from "./site-footer";
import { BranchHeader, BranchPageIntro, type BranchSiteConfig } from "./branch-site-shared";

export function BranchTherapistsPage({ config }: { config: BranchSiteConfig }) {
  const therapists = config.therapists ?? [];
  return (
    <LegalModalProvider>
      <main className="branchSite branchSubpage">
        <BranchHeader config={config} />
        <BranchPageIntro eyebrow="OUR TEAM" title="함께하는 치료사" description="치료사 구성과 전문 분야는 지점별로 독립적으로 안내합니다." />
        <section className="branchTeamPage contentShell">
          {therapists.length ? <div className="therapistGrid">{therapists.map((therapist) => (
            <article key={therapist.name}>
              <div className="therapistImage">{therapist.image ? <img src={therapist.image} alt={therapist.name} /> : <span>{therapist.name.slice(0,1)}</span>}</div>
              <p className="eyebrow">{therapist.role}</p><h3>{therapist.name}</h3><p>{therapist.specialties.join(" · ")}</p>
            </article>
          ))}</div> : <p className="branchEmptyState">지점 치료사 정보를 준비 중입니다.</p>}
        </section>
        <SiteFooter businessInfo={config.businessInfo ?? null} />
      </main>
    </LegalModalProvider>
  );
}
