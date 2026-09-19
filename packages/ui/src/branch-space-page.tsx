import { LegalModalProvider } from "./legal-modal";
import { SiteFooter } from "./site-footer";
import { BranchHeader, BranchPageIntro, type BranchSiteConfig } from "./branch-site-shared";

export function BranchSpacePage({ config }: { config: BranchSiteConfig }) {
  const fallbackGallery = config.gallery ?? [];
  const fallbackHighlights = config.spaceHighlights ?? [];
  const spaces = config.spaces ?? fallbackGallery.map((image, index) => ({
    image,
    title: `공간 ${String(index + 1).padStart(2, "0")}`,
    description: fallbackHighlights[index] ?? "지점 공간을 소개합니다."
  }));

  return (
    <LegalModalProvider>
      <main className="branchSite branchSubpage">
        <BranchHeader config={config} />
        <BranchPageIntro eyebrow="OUR SPACE" title="치료와 상담이 이루어지는 공간" description="각 공간의 용도와 특징을 사진과 함께 확인할 수 있습니다." />
        <section className="branchSpacePage contentShell">
          {spaces.length ? (
            <div className="branchSpaceCards">
              {spaces.map((space, index) => (
                <article className="branchSpaceCard" key={`${space.image}-${index}`}>
                  <img src={space.image} alt={`${config.name} ${space.title}`} loading="lazy" />
                  <div className="branchSpaceCardCopy">
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <h2>{space.title}</h2>
                    <p>{space.description}</p>
                  </div>
                </article>
              ))}
            </div>
          ) : <p className="branchEmptyState">공간 정보를 준비 중입니다.</p>}
        </section>
        <SiteFooter businessInfo={config.businessInfo ?? null} />
      </main>
    </LegalModalProvider>
  );
}
