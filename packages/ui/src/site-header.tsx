"use client";

import Link from "next/link";
import { useState } from "react";

export type HeaderItem = { label: string; href: string };

export function SiteHeader({ logo = "/logo.png", items, compact = false }: { logo?: string; items: HeaderItem[]; compact?: boolean }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className={`siteHeader ${compact ? "siteHeaderCompact" : ""}`}>
        <Link href="/" className="siteBrand" aria-label="하모니 홈" onClick={() => setOpen(false)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo} alt="하모니 발달클리닉" />
        </Link>
        <nav className="siteNav" aria-label="주요 메뉴">
          {items.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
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
          {items.map((item, index) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
              <span>{String(index + 1).padStart(2, "0")}</span>{item.label}
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
}
