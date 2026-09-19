"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export type HeaderItem = { label: string; href: string };

function getHash(href: string) {
  const index = href.indexOf("#");
  return index >= 0 ? href.slice(index) : "";
}

export function SiteHeader({ logo = "/logo-approved.png", items, compact = false, homeHref = "/" }: { logo?: string; items: HeaderItem[]; compact?: boolean; homeHref?: string }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [onDark, setOnDark] = useState(false);
  const [activeHref, setActiveHref] = useState("");

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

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

  return (
    <>
      <header className={`siteHeader ${compact ? "siteHeaderCompact" : ""} ${onDark && !open ? "is-on-dark" : ""} ${open ? "is-menu-open" : ""}`}>
        <Link href={homeHref} className="siteBrand" aria-label="하모니 홈" onClick={() => setOpen(false)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo} alt="하모니 발달클리닉" />
        </Link>
        <nav className="siteNav" aria-label="주요 메뉴">
          {items.map((item) => {
            const hash = getHash(item.href);
            const active = hash ? activeHref === item.href : pathname === item.href;
            return <Link key={item.href} className={active ? "isActive" : ""} aria-current={active ? "location" : undefined} href={item.href}>{item.label}</Link>;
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
            const hash = getHash(item.href);
            const active = hash ? activeHref === item.href : pathname === item.href;
            return (
              <Link key={item.href} className={active ? "isActive" : ""} aria-current={active ? "location" : undefined} href={item.href} onClick={() => setOpen(false)}>
                <span>{String(index + 1).padStart(2, "0")}</span>{item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </>
  );
}
