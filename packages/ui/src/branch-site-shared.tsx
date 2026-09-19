import { SiteHeader } from "./site-header";
import type { FooterBusinessInfo } from "./site-footer";

export type BranchTherapist = {
  name: string;
  role: string;
  specialties: string[];
  credentials?: string[];
  image?: string;
  isPlaceholder?: boolean;
};

export type BranchNotice = {
  title: string;
  label: string;
  date: string;
  summary: string;
  href?: string;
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

export type BranchSpaceItem = {
  image: string;
  title: string;
  description: string;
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
  notices?: BranchNotice[];
  events?: BranchEvent[];
  spaces?: BranchSpaceItem[];
  gallery?: string[];
  spaceHighlights?: string[];
  visitDetails?: BranchVisitDetail[];
  mapLinks?: {
    naver?: string;
    kakao?: string;
  };
  mapPreviewImage?: string;
  businessInfo?: FooterBusinessInfo | null;
};

export function getBranchNav(config: BranchSiteConfig) {
  const base = `/${config.code}`;

  return [
    { label: "ABOUT", href: `${base}/about` },
    { label: "PROGRAM", href: `${base}/programs` },
    { label: "THERAPISTS", href: `${base}/therapists` },
    { label: "COMMUNITY", href: `/community?location=${config.code}` },
    { label: "SPACE", href: `${base}/space` },
    { label: "CONTACT", href: `${base}/contact` },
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
