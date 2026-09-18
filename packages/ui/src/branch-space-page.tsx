import { LegalModalProvider } from "./legal-modal";
import { SiteFooter } from "./site-footer";
import { BranchHeader, BranchPageIntro, type BranchSiteConfig } from "./branch-site-shared";

export function BranchSpacePage({ config }: { config: BranchSiteConfig }) {
  const gallery = config.gallery ?? [];
  const highlights = config.spaceHighlights ?? [];
  return (
    <LegalModalProvider>
      <main className="branchSite branchSubpage">
        <BranchHeader config={config} />
        <BranchPageIntro eyebrow="OUR SPACE" title="치료와 상담이 이루어지는 공간" description="아이와 보호자가 편안하게 머물 수 있도록 준비한 지점 공간을 소개합니다." />
        <section className="branchSpacePage contentShell">
          {gallery.length ? <div className="branchSpaceGallery">{gallery.map((src, i) => <img key={`${src}-${i}`} src={src} alt={`${config.name} 공간 ${i+1}`} />)}</div> : null}
          {highlights.length ? <ul className="spaceHighlights detail">{highlights.map((item) => <li key={item}>{item}</li>)}</ul> : null}
          {!gallery.length && !highlights.length ? <p className="branchEmptyState">공간 정보를 준비 중입니다.</p> : null}
        </section>
        <SiteFooter businessInfo={config.businessInfo ?? null} />
      </main>
    </LegalModalProvider>
  );
}
