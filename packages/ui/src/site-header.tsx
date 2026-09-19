"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export type HeaderSubItem = { label: string; href: string; children?: HeaderSubItem[] };
export type HeaderItem = { label: string; href: string; children?: HeaderSubItem[] };

function getHash(href: string) {
  const index = href.indexOf("#");
  return index >= 0 ? href.slice(index) : "";
}

function getPath(href: string) {
  const hashIndex = href.indexOf("#");
  const queryIndex = href.indexOf("?");
  const end = [hashIndex, queryIndex].filter((index) => index >= 0).sort((a, b) => a - b)[0];
  return end === undefined ? href : href.slice(0, end);
}

export function SiteHeader({
  logo = "/logo-approved.png",
  items,
  compact = false,
  homeHref = "/"
}: {
  logo?: string;
  items: HeaderItem[];
  compact?: boolean;
  homeHref?: string;
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [onDark, setOnDark] = useState(false);
  const [activeHref, setActiveHref] = useState("");

  useEffect(() => {
    let frame = 0;

    const sync = () => {
      frame = 0;
      const headerProbe = Math.min(window.innerHeight - 1, compact ? 44 : 46);
      const viewportFocus = window.innerHeight * 0.5;

      const themedSections = Array.from(document.querySelectorAll<HTMLElement>("[data-header-theme]"));
      const themed = themedSections.find((element) => {
        const rect = element.getBoundingClientRect();
        return rect.top <= headerProbe && rect.bottom > headerProbe;
      });
      setOnDark(themed?.dataset.headerTheme === "dark");

      const keyedSections = Array.from(document.querySelectorAll<HTMLElement>("[data-nav-key]"));
      const keyed = keyedSections.find((element) => {
        const rect = element.getBoundingClientRect();
        return rect.top <= viewportFocus && rect.bottom > viewportFocus;
      });

      if (keyed?.dataset.navKey) {
        setActiveHref(keyed.dataset.navKey);
        return;
      }

      const matching = items.find((item) => {
        const hash = getHash(item.href);
        if (!hash) return false;
        const target = document.querySelector<HTMLElement>(hash);
        if (!target) return false;
        const rect = target.getBoundingClientRect();
        return rect.top <= viewportFocus && rect.bottom > viewportFocus;
      });
      setActiveHref(matching?.href ?? "");
    };

    const requestSync = () => {
      if (!frame) frame = window.requestAnimationFrame(sync);
    };

    sync();
    window.addEventListener("scroll", requestSync, { passive: true });
    window.addEventListener("resize", requestSync);
    return () => {
      window.removeEventListener("scroll", requestSync);
      window.removeEventListener("resize", requestSync);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [compact, items]);

  const isSubItemActive = (item: HeaderSubItem): boolean => {
    const childPath = getPath(item.href);
    if (childPath.startsWith("/") && childPath !== "/" && pathname === childPath) return true;
    return item.children?.some(isSubItemActive) ?? false;
  };

  const isItemActive = (item: HeaderItem) => {
    const hash = getHash(item.href);
    if (hash && activeHref === item.href) return true;
    if (!hash && pathname === getPath(item.href)) return true;
    return item.children?.some(isSubItemActive) ?? false;
  };

  return (
    <>
      <header className={`siteHeader ${compact ? "siteHeaderCompact" : ""} ${onDark && !open ? "is-on-dark" : ""} ${open ? "is-menu-open" : ""}`}>
        <Link href={homeHref} className="siteBrand" aria-label="하모니 홈" onClick={() => setOpen(false)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo} alt="하모니 발달클리닉" />
        </Link>
        <nav className="siteNav" aria-label="주요 메뉴">
          {items.map((item) => {
            const active = isItemActive(item);
            return (
              <div className={`siteNavItem ${item.children?.length ? "hasChildren" : ""}`} key={item.href}>
                <Link className={active ? "isActive" : ""} aria-current={active ? "location" : undefined} href={item.href}>{item.label}</Link>
                {item.children?.length ? (
                  <div className="siteNavDropdown">
                    {item.children.map((child) => child.children?.length ? (
                      <div className="siteNavDropdownGroup" key={child.href}>
                        <Link className="siteNavDropdownParent" href={child.href}>{child.label}</Link>
                        <div className="siteNavNested">
                          {child.children.map((nested) => <Link key={nested.href} href={nested.href}>{nested.label}</Link>)}
                        </div>
                      </div>
                    ) : <Link key={child.href} href={child.href}>{child.label}</Link>)}
                  </div>
                ) : null}
              </div>
            );
          })}
        </nav>
        <button
          className={`mobileMenuButton ${open ? "isOpen" : ""}`}
          type="button"
          aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span /><span />
        </button>
      </header>
      <div className={`mobileMenu ${open ? "isOpen" : ""}`} aria-hidden={!open}>
        <nav aria-label="모바일 메뉴">
          {items.map((item, index) => {
            const active = isItemActive(item);
            return (
              <div className="mobileMenuGroup" key={item.href}>
                <Link className={active ? "isActive" : ""} aria-current={active ? "location" : undefined} href={item.href} onClick={() => setOpen(false)}>
                  <span>{String(index + 1).padStart(2, "0")}</span>{item.label}
                </Link>
                {item.children?.length ? (
                  <div className="mobileSubnav">
                    {item.children.map((child) => child.children?.length ? (
                      <div className="mobileSubnavGroup" key={child.href}>
                        <Link className="mobileSubnavParent" href={child.href} onClick={() => setOpen(false)}>{child.label}</Link>
                        <div className="mobileNestedSubnav">
                          {child.children.map((nested) => <Link key={nested.href} href={nested.href} onClick={() => setOpen(false)}>{nested.label}</Link>)}
                        </div>
                      </div>
                    ) : <Link key={child.href} href={child.href} onClick={() => setOpen(false)}>{child.label}</Link>)}
                  </div>
                ) : null}
              </div>
            );
          })}
        </nav>
      </div>
    </>
  );
}
