import Link from "next/link";
import { brandContact } from "@harmony/content";
import { LegalButtons } from "./legal-modal";

export type FooterBusinessInfo = {
  businessName?: string;
  representative?: string;
  address?: string;
  phone?: string;
  email?: string;
  businessRegistrationNumber?: string;
};

function NaverIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5 5.5h4.3l5.4 7.6V5.5H19v13h-4.1L9.3 10.7v7.8H5z" /></svg>;
}
function InstagramIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4.5" y="4.5" width="15" height="15" rx="4.2" fill="none" stroke="currentColor" strokeWidth="1.8" /><circle cx="12" cy="12" r="3.8" fill="none" stroke="currentColor" strokeWidth="1.8" /><circle cx="17.2" cy="6.9" r="1.1" fill="currentColor" /></svg>;
}
function YouTubeIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="6.5" width="17" height="11" rx="3.2" fill="currentColor" /><path fill="#fff" d="M10 9.3 15.3 12 10 14.7z" /></svg>;
}
function KakaoIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 5c-4.7 0-8.5 2.9-8.5 6.6 0 2.3 1.5 4.4 3.8 5.6l-.8 3.4c-.1.3.2.6.5.4l4-2.7c.3 0 .6.1 1 .1 4.7 0 8.5-2.9 8.5-6.6S16.7 5 12 5Z" /></svg>;
}
function SocialIcon({ label }: { label: string }) {
  switch (label) {
    case "NAVER BLOG": return <NaverIcon />;
    case "INSTAGRAM": return <InstagramIcon />;
    case "YOUTUBE": return <YouTubeIcon />;
    case "KAKAO": return <KakaoIcon />;
    default: return <span>{label.slice(0, 1)}</span>;
  }
}

export function SiteFooter({
  logo = "/logo-approved.webp",
  businessLine,
  businessInfo
}: {
  logo?: string;
  businessLine?: string;
  businessInfo?: FooterBusinessInfo | null;
}) {
  const info = businessInfo === undefined ? brandContact : businessInfo;

  return (
    <footer className="siteFooter compactFooter" data-header-theme="light">
      <div className="compactFooterMain">
        <div className="compactFooterInfo">
          {info ? (
            <>
              <p>
                {info.businessName ? <span>{info.businessName}</span> : null}
                {info.representative ? <><i>·</i><span>대표자 : {info.representative}</span></> : null}
                {info.address ? <><i>·</i><span>{info.address}</span></> : null}
              </p>
              <p>
                {info.phone ? <span>TEL : {info.phone}</span> : null}
                {info.email ? <><i>·</i><span>E-mail : {info.email}</span></> : null}
                {info.businessRegistrationNumber ? <><i>·</i><span>사업자등록번호 : {info.businessRegistrationNumber}</span></> : null}
              </p>
            </>
          ) : (
            <p>하모니 아동·청소년 발달클리닉</p>
          )}
          {businessLine ? <p className="footerBusiness">{businessLine}</p> : null}
        </div>

        <div className="compactFooterBrand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo} alt="하모니아동발달클리닉" />
          <div className="footerSocials" aria-label="하모니 SNS">
            {brandContact.socials.map((social) => (
              <a key={social.label} className="footerSocialLink" href={social.href} target="_blank" rel="noreferrer" aria-label={social.label} title={social.label}>
                <SocialIcon label={social.label} />
                <span className="srOnly">{social.label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="footerMeta compactFooterMeta">
        <div className="footerMetaLinks">
          <nav className="footerCommunityLinks" aria-label="커뮤니티">
            <Link href="/notices">공지사항</Link>
            <Link href="/events">이벤트</Link>
            <Link href="/inquiry">1:1 문의</Link>
          </nav>
          <LegalButtons />
        </div>
        <span>© 2026 Harmony Development Clinic.</span>
      </div>
    </footer>
  );
}
