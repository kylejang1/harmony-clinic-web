"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

export type WebsitePopupPlacement = "main" | "gangnam" | "daejeon";

export type WebsitePopupItem = {
  id: string;
  placement: WebsitePopupPlacement;
  title: string;
  content: string;
  imageUrl: string | null;
  ctaLabel: string | null;
  ctaHref: string | null;
  targetPaths: string[];
  dismissDays: number;
  priority: number;
};

function matchesPath(pathname: string, target: string) {
  if (target === "*" || target === "/*") return true;
  if (target.endsWith("*")) return pathname.startsWith(target.slice(0, -1));
  return pathname === target;
}

function dismissalKey(id: string) {
  return `harmony-popup-dismissed:${id}`;
}

function isDismissed(id: string) {
  try {
    const raw = window.localStorage.getItem(dismissalKey(id));
    if (!raw) return false;
    const until = Number(raw);
    if (!Number.isFinite(until) || until <= Date.now()) {
      window.localStorage.removeItem(dismissalKey(id));
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

export function WebsitePopupHost({ popups }: { popups: WebsitePopupItem[] }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const locationContext = searchParams.get("location");
  const currentPlacement: WebsitePopupPlacement =
    pathname.startsWith("/gangnam") || locationContext === "gangnam"
      ? "gangnam"
      : pathname.startsWith("/daejeon") || locationContext === "daejeon"
        ? "daejeon"
        : "main";
  const [hiddenIds, setHiddenIds] = useState<string[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const visiblePopups = useMemo(() => {
    if (!mounted) return [];

    return [...popups]
      .sort((left, right) => right.priority - left.priority)
      .filter((item) => {
        if (pathname.startsWith("/motion-lab")) return false;
        if (hiddenIds.includes(item.id) || isDismissed(item.id)) return false;
        if (item.placement !== currentPlacement) return false;
        if (item.ctaHref && pathname === item.ctaHref) return false;
        return item.targetPaths.some((target) => matchesPath(pathname, target));
      })
      .slice(0, 2);
  }, [currentPlacement, hiddenIds, mounted, pathname, popups]);

  useEffect(() => {
    if (!visiblePopups.length) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setHiddenIds((current) => [...new Set([...current, ...visiblePopups.map((popup) => popup.id)])]);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [visiblePopups]);

  if (!visiblePopups.length) return null;

  const closePopup = (id: string) => {
    setHiddenIds((current) => current.includes(id) ? current : [...current, id]);
  };

  const closeAll = () => {
    setHiddenIds((current) => [...new Set([...current, ...visiblePopups.map((popup) => popup.id)])]);
  };

  const dismissPopup = (popup: WebsitePopupItem) => {
    if (popup.dismissDays > 0) {
      try {
        const until = Date.now() + popup.dismissDays * 24 * 60 * 60 * 1000;
        window.localStorage.setItem(dismissalKey(popup.id), String(until));
      } catch {
        // Closing still works when storage is unavailable.
      }
    }
    closePopup(popup.id);
  };

  return (
    <div className="websitePopupBackdrop" role="presentation" onClick={closeAll}>
      <div
        className={`websitePopupCluster ${visiblePopups.length > 1 ? "isPair" : "isSingle"}`}
        role="dialog"
        aria-modal="true"
        aria-label="이벤트 팝업"
        onClick={(event) => event.stopPropagation()}
      >
        {visiblePopups.map((popup) => (
          <section className="websitePopup" aria-labelledby={`popup-title-${popup.id}`} key={popup.id}>
            {popup.imageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img className="websitePopupImage" src={popup.imageUrl} alt="" />
            ) : null}
            <button className="websitePopupClose" type="button" aria-label={`${popup.title} 팝업 닫기`} onClick={() => closePopup(popup.id)}>×</button>
            <div className="websitePopupBody">
              <p className="eyebrow">EVENT</p>
              <h2 id={`popup-title-${popup.id}`}>{popup.title}</h2>
              <p>{popup.content}</p>
              <div className="websitePopupActions">
                {popup.ctaHref ? (
                  <Link className="primaryButton" href={popup.ctaHref} onClick={() => closePopup(popup.id)}>
                    {popup.ctaLabel || "자세히 보기"} <span>→</span>
                  </Link>
                ) : null}
                {popup.dismissDays > 0 ? (
                  <button className="websitePopupDismiss" type="button" onClick={() => dismissPopup(popup)}>
                    {popup.dismissDays === 1 ? "오늘 하루 보지 않기" : `${popup.dismissDays}일 동안 보지 않기`}
                  </button>
                ) : null}
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
