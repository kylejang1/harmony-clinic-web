import { SiteHeader } from "@harmony/ui";

export function BoardHeader() {
  return (
    <div className="boardSubHeader">
      <SiteHeader
        homeHref="/"
        items={[
          { label: "HOME", href: "/" },
          { label: "COMMUNITY", href: "/community" },
          { label: "공지사항", href: "/notices" },
          { label: "1:1 문의", href: "/inquiry" },
          { label: "치료사 구인구직", href: "/recruitment" }
        ]}
      />
    </div>
  );
}
