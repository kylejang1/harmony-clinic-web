import { brandContact } from "@harmony/content";
import { LegalModalProvider } from "./legal-modal";
import { SiteFooter } from "./site-footer";
import { BranchHeader, BranchPageIntro, type BranchSiteConfig } from "./branch-site-shared";

export function BranchContactPage({ config }: { config: BranchSiteConfig }) {
  const visitDetails = config.visitDetails ?? [];
  const hours = config.hours ?? [];
  const kakaoSearchUrl = config.address ? `https://map.kakao.com/link/search/${encodeURIComponent(config.address)}` : undefined;
  const kakaoMapUrl = config.mapLinks?.kakao ?? kakaoSearchUrl;

  return (
    <LegalModalProvider>
      <main className="branchSite branchSubpage">
        <BranchHeader config={config} />
        <BranchPageIntro eyebrow={`CONTACT · ${config.englishName}`} title="오시는 길 · 상담문의" description="주소, 교통편과 상담 연락처를 지점별로 안내합니다." />
        <section className="branchContactPage contentShell">
          {config.address ? (
            <div className="branchContactMap">
              {config.mapPreviewImage && kakaoMapUrl ? (
                <a
                  className="branchStaticMap"
                  href={kakaoMapUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${config.name} 위치를 카카오맵에서 보기`}
                >
                  <img src={config.mapPreviewImage} alt={`${config.name} 위치 안내`} loading="lazy" />
                  <span className="branchStaticMapCta" aria-hidden="true">
                    카카오맵에서 보기 <span>↗</span>
                  </span>
                </a>
              ) : (
                <div className="branchStaticMapFallback">
                  <p>{config.address}</p>
                  {kakaoMapUrl ? <a href={kakaoMapUrl} target="_blank" rel="noreferrer">카카오맵에서 위치 보기 ↗</a> : null}
                </div>
              )}
            </div>
          ) : <div className="branchContactMap empty"><p>지점 지도 정보를 준비 중입니다.</p></div>}

          <div className="branchContactInfo">
            <h2>{config.name}</h2>
            {config.address ? <p className="branchContactAddress">{config.address}</p> : null}
            <dl className="branchContactList">
              {config.phone ? <div><dt>전화</dt><dd>{config.phone}</dd></div> : null}
              {hours.length ? <div><dt>운영</dt><dd>{hours.map((line) => <span key={line}>{line}</span>)}</dd></div> : null}
              {visitDetails.map((detail) => <div key={detail.label}><dt>{detail.label}</dt><dd>{detail.lines.map((line) => <span key={line}>{line}</span>)}</dd></div>)}
              <div><dt>이메일</dt><dd>{brandContact.email}</dd></div>
            </dl>
            <div className="branchContactActions">
              <a className="primaryButton" href={`mailto:${brandContact.email}`}>이메일 상담 <span>→</span></a>
              {kakaoMapUrl ? <a className="branchMapLink" href={kakaoMapUrl} target="_blank" rel="noreferrer">카카오맵에서 보기 ↗</a> : null}
            </div>
          </div>
        </section>
        <SiteFooter businessInfo={config.businessInfo ?? null} />
      </main>
    </LegalModalProvider>
  );
}
