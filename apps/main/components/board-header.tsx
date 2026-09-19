import Link from "next/link";
import { SubpageHeader } from "./subpage-header";

export type CommunityLocation = "gangnam" | "daejeon";
export type CommunitySection = "notice" | "event" | "inquiry";

function communityHref(path: string, location?: CommunityLocation) {
  return location ? `${path}?location=${location}` : path;
}

export function BoardHeader({
  active,
  location
}: {
  active?: CommunitySection;
  location?: CommunityLocation;
}) {
  return (
    <>
      <SubpageHeader label="COMMUNITY" />
      <nav className="communitySubnav" aria-label="커뮤니티 메뉴">
        <Link className={active === "notice" ? "isActive" : ""} href={communityHref("/notices", location)}>NOTICE</Link>
        <Link className={active === "event" ? "isActive" : ""} href={communityHref("/events", location)}>EVENT</Link>
        <Link className={active === "inquiry" ? "isActive" : ""} href={communityHref("/inquiry", location)}>1:1 INQUIRY</Link>
      </nav>
    </>
  );
}
