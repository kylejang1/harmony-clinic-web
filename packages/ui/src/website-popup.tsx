"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

export type WebsitePopupItem = {
  id: string;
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
  const [hiddenIds, setHiddenIds] = useState<string[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const popup = useMemo(() => {
    if (!mounted) return null;

    return [...popups]
      .sort((left, right) => right.priority - left.priority)
      .find((item) => {
        if (hiddenIds.includes(item.id) || isDismissed(item.id)) return false;
        if (item.ctaHref && pathname === item.ctaHref) return false;
        return item.targetPaths.some((target) => matchesPath(pathname, target));
      }) ?? null;
  }, [hiddenIds, mounted, pathname, popups]);

  if (!popup) return null;

  const close = () => {
    setHiddenIds((current) => current.includes(popup.id) ? current : [...current, popup.id]);
  };

  const dismiss = () => {
    if (popup.dismissDays > 0) {
      try {
        const until = Date.now() + popup.dismissDays * 24 * 60 * 60 * 1000;
        window.localStorage.setItem(dismissalKey(popup.id), String(until));
      } catch {
        // Closing still works when storage is unavailable.
      }
    }
    close();
  };

  return (
    <div className="websitePopupBackdrop" role="presentation" onClick={close}>
      <section className="websitePopup" role="dialog" aria-modal="true" aria-labelledby={`popup-title-${popup.id}`} onClick={(event) => event.stopPropagation()}>
        {popup.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="websitePopupImage" src={popup.imageUrl} alt="" />
        ) : null}
        <button className="websitePopupClose" type="button" aria-label="팝업 닫기" onClick={close}>×</button>
        <div className="websitePopupBody">
          <p className="eyebrow">EVENT</p>
          <h2 id={`popup-title-${popup.id}`}>{popup.title}</h2>
          <p>{popup.content}</p>
          <div className="websitePopupActions">
            {popup.ctaHref ? (
              <Link className="primaryButton" href={popup.ctaHref} onClick={close}>
                {popup.ctaLabel || "자세히 보기"} <span>→</span>
              </Link>
            ) : null}
            {popup.dismissDays > 0 ? (
              <button className="websitePopupDismiss" type="button" onClick={dismiss}>
                {popup.dismissDays === 1 ? "오늘 하루 보지 않기" : `${popup.dismissDays}일 동안 보지 않기`}
              </button>
            ) : null}
          </div>
        </div>
      </section>
    </div>
  );
}
