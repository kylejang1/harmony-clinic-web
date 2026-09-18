import { brandContact } from "@harmony/content";
import { LegalButtons } from "./legal-modal";

export function SiteFooter({ logo = "/logo.png", businessLine }: { logo?: string; businessLine?: string }) {
  return (
    <footer className="siteFooter">
      <div className="footerPrimary">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logo} alt="하모니아동발달클리닉" />
        <p>아이들과 부모님에게 행복과 기쁨을 드리는 하모니 아동·청소년 발달클리닉입니다.</p>
      </div>
      <div className="footerSocials" aria-label="하모니 SNS">
        {brandContact.socials.map((social) => <a key={social.label} href={social.href} target="_blank" rel="noreferrer">{social.label}</a>)}
      </div>
      <div className="footerBusinessGrid">
        <span>{brandContact.businessName}</span>
        <span>대표자 : {brandContact.representative}</span>
        <span>{brandContact.address}</span>
        <span>TEL : <a href={`tel:${brandContact.phone.replace(/-/g, "")}`}>{brandContact.phone}</a></span>
        <span>E-mail : <a href={`mailto:${brandContact.email}`}>{brandContact.email}</a></span>
        <span>사업자등록번호 : {brandContact.businessRegistrationNumber}</span>
      </div>
      {businessLine ? <p className="footerBusiness">{businessLine}</p> : null}
      <div className="footerMeta">
        <LegalButtons />
        <span>© 2026 Harmony Development Clinic.</span>
      </div>
    </footer>
  );
}
