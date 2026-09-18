import { LegalButtons } from "./legal-modal";

export function SiteFooter({ logo = "/logo.png", businessLine }: { logo?: string; businessLine?: string }) {
  return (
    <footer className="siteFooter">
      <div className="footerPrimary">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logo} alt="하모니 발달클리닉" />
        <p>사람마다 다른 성장의 여정을 함께합니다.</p>
      </div>
      {businessLine ? <p className="footerBusiness">{businessLine}</p> : null}
      <div className="footerMeta">
        <LegalButtons />
        <span>© 2026 Harmony Development Clinic.</span>
      </div>
    </footer>
  );
}
