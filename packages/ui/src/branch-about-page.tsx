import { LegalModalProvider } from "./legal-modal";
import { SiteFooter } from "./site-footer";
import { BranchHeader, BranchPageIntro, type BranchSiteConfig } from "./branch-site-shared";

export function BranchAboutPage({ config }: { config: BranchSiteConfig }) {
  return (
    <LegalModalProvider>
      <main className="branchSite branchSubpage">
        <BranchHeader config={config} />
        <BranchPageIntro eyebrow={`ABOUT ${config.englishName}`} title={config.introTitle} description={config.introBody} />
        <section className="branchAboutBody contentShell">
          <div>
            <p className="eyebrow">HARMONY CLINIC</p>
            <h2>아이와 보호자의 이야기를 함께 듣습니다.</h2>
          </div>
          <div>
            <p>초기 상담과 필요한 진단평가를 통해 현재의 강점과 어려움을 구체적으로 확인하고, 개개인의 필요에 맞는 치료·상담 방향을 안내합니다.</p>
            <p>지점마다 실제 운영 프로그램과 치료사, 이벤트는 독립적으로 관리되며 같은 하모니의 치료 철학과 디자인 체계를 공유합니다.</p>
          </div>
        </section>
        <section className="branchPhilosophy contentShell subpage">
          <div className="branchPhilosophyGrid">
            <article><span>♡</span><h3>이해</h3><p>마음과 현재의 어려움을 깊이 들여다봅니다.</p></article>
            <article><span>◎</span><h3>연결</h3><p>아이와 일상, 보호자를 자연스럽게 이어갑니다.</p></article>
            <article><span>⌁</span><h3>성장</h3><p>오늘의 작은 변화를 더 큰 내일로 이어갑니다.</p></article>
          </div>
        </section>
        <SiteFooter businessInfo={config.businessInfo ?? null} />
      </main>
    </LegalModalProvider>
  );
}
