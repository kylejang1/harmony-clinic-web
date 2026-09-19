import { SiteHeader } from "./site-header";
import type { FooterBusinessInfo } from "./site-footer";

export type BranchTherapist = {
  name: string;
  role: string;
  specialties: string[];
  image?: string;
};

export type BranchEvent = {
  title: string;
  label: string;
  period: string;
  summary: string;
  href?: string;
};

export type BranchProgram = {
  title: string;
  summary: string;
};

export type BranchVisitDetail = {
  label: string;
  lines: string[];
};

export type BranchSiteConfig = {
  code: string;
  name: string;
  englishName: string;
  heroImage: string;
  heroKicker: string;
  heroTitle: string;
  heroDescription: string;
  introTitle: string;
  introBody: string;
  phone?: string;
  address?: string;
  hours?: string[];
  programs?: BranchProgram[];
  therapists?: BranchTherapist[];
  events?: BranchEvent[];
  gallery?: string[];
  spaceHighlights?: string[];
  visitDetails?: BranchVisitDetail[];
  mapLinks?: {
    naver?: string;
    kakao?: string;
  };
  mapEmbed?: {
    timestamp: string;
    key: string;
  };
  businessInfo?: FooterBusinessInfo | null;
};

export function getBranchNav(config: BranchSiteConfig) {
  const base = `/${config.code}`;

  return [
    { label: "센터 소개", href: `${base}/about` },
    { label: "프로그램", href: `${base}/programs` },
    { label: "치료사", href: `${base}/therapists` },
    { label: "이벤트", href: `${base}/events` },
    { label: "공간", href: `${base}/space` },
    { label: "상담문의", href: `${base}/contact` },
  ];
}

export function BranchHeader({
  config,
  overlay = false,
}: {
  config: BranchSiteConfig;
  overlay?: boolean;
}) {
  const base = `/${config.code}`;

  return (
    <div className={overlay ? "branchOverlayHeader" : "branchSubHeader"}>
      <SiteHeader items={getBranchNav(config)} compact homeHref={base} />
    </div>
  );
}

export function BranchPageIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="branchPageIntro contentShell">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p>{description}</p>
    </section>
  );
}
