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
          { label: "이벤트", href: "/events" },
          { label: "1:1 문의", href: "/inquiry" }
        ]}
      />
    </div>
  );
}
