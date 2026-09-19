"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

const TYPE_SELECTORS = [
  ".sectionTitle h2",
  ".programHubHeroCopy h1",
  ".programDetailHeroCopy h1",
  ".programProcessHero h1",
  ".programCollectionHeading h2",
  ".programProcessSteps > header h2",
  ".programProcessGalleryLead h2",
  ".programAssessmentNote h2",
  ".branchPageIntro h1"
].join(",");

const CHOREO_PAIRS = [
  [".programHubHero", ".programHubHeroCopy", ".programHubHeroVisual"],
  [".programDetailHero", ".programDetailHeroCopy", ".programDetailHeroVisual"],
  [".programProcessHero", ":scope > div:first-child", ".programProcessHeroImage"],
  [".locations", ".sectionTitle", ".centerViewport"]
] as const;

const TONE_RULES = [
  [".hero", "#faf8f4"],
  [".philosophy", "#faf8f4"],
  [".programScroll", "#f0ece6"],
  [".homeCommunity", "#f6f1ea"],
  [".locations", "#faf8f4"],
  [".branchHero", "#faf8f4"],
  [".branchNews", "#faf8f4"],
  [".branchSpace", "#f3eee7"],
  [".branchOverviewVisit", "#faf8f4"],
  [".programHubHero", "#faf8f4"],
  [".programHubCategories", "#f5f0e9"],
  [".programDetailHero", "#faf8f4"],
  [".programCollection", "#faf8f4"],
  [".programSpecialBand", "#f1ece5"],
  [".programProcessHero", "#faf8f4"],
  [".programProcessSteps", "#f6f1ea"],
  [".programProcessGallery", "#faf8f4"]
] as const;

const REVEAL_SELECTORS = [
  ".sectionTitle",
  ".philosophyGrid article",
  ".branchCommunityHeading",
  ".branchNewsPanel",
  ".branchSpaceCard",
  ".branchOverviewVisit",
  ".programHubHero > *",
  ".programHubCard",
  ".programDetailHero > *",
  ".programProcessHero > *",
  ".programCollectionHeading",
  ".programInfoCard",
  ".programProcessSteps li",
  ".programProcessGallery figure",
  ".programAssessmentNote > .sectionShell",
  ".programProcessInquiry > .sectionShell",
  ".branchPageIntro",
  ".locationIndexCard",
  ".centerSlide"
].join(",");

const LINE_SELECTORS = [
  ".programSubnav",
  ".programCategoryNav",
  ".branchOverviewVisit",
  ".branchNewsPanelHeader",
  ".sectionTitle.split"
].join(",");

const DEPTH_SELECTORS = [
  ".programHubCard",
  ".programInfoCard",
  ".branchSpaceCard",
  ".branchNewsPanel",
  ".centerSlide"
].join(",");

const PARALLAX_IMAGE_SELECTORS = [
  ".branchSpaceCard > img",
  ".programHubCardMedia > img",
  ".programInfoMedia > img",
  ".programProcessGallery figure > img",
  ".centerImage img"
].join(",");

const MASK_SELECTORS = [
  ".branchSpaceCard > img",
  ".programHubCardMedia > img",
  ".programInfoMedia > img",
  ".programProcessGallery figure > img",
  ".centerImage img"
].join(",");

export function PremiumMotion() {
  const pathname = usePathname();
  const progressRef = useRef<HTMLDivElement>(null);
  const previousPath = useRef(pathname);
  const [routeRevealKey, setRouteRevealKey] = useState(0);

  useLayoutEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    setRouteRevealKey((value) => value + 1);
  }, [pathname]);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    const typeItems = Array.from(document.querySelectorAll<HTMLElement>(TYPE_SELECTORS));
    const revealItems = Array.from(document.querySelectorAll<HTMLElement>(REVEAL_SELECTORS));
    const maskItems = Array.from(document.querySelectorAll<HTMLElement>(MASK_SELECTORS));
    const lineItems = Array.from(document.querySelectorAll<HTMLElement>(LINE_SELECTORS));
    const depthItems = Array.from(document.querySelectorAll<HTMLElement>(DEPTH_SELECTORS));
    const parallaxImages = Array.from(document.querySelectorAll<HTMLImageElement>(PARALLAX_IMAGE_SELECTORS));
    const finePointer = window.matchMedia("(min-width: 901px) and (pointer: fine)");
    const mainSurface = document.querySelector<HTMLElement>("main");
    const originalSurface = mainSurface?.style.backgroundColor ?? "";
    const typographyOriginals = new Map<HTMLElement, string>();
    const choreography = CHOREO_PAIRS.flatMap(([containerSelector, textSelector, mediaSelector]) => {
      return Array.from(document.querySelectorAll<HTMLElement>(containerSelector)).flatMap((container) => {
        const text = container.querySelector<HTMLElement>(textSelector);
        const media = container.querySelector<HTMLElement>(mediaSelector);
        return text && media ? [{ container, text, media }] : [];
      });
    });
    const toneSections = TONE_RULES.flatMap(([selector, color]) =>
      Array.from(document.querySelectorAll<HTMLElement>(selector)).map((element) => ({ element, color }))
    ).sort((left, right) => left.element.offsetTop - right.element.offsetTop);

    const typeObserver = new IntersectionObserver((entries, observer) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const element = entry.target as HTMLElement;
        element.classList.add("is-motion-type-in");
        observer.unobserve(element);
      }
    }, { threshold: 0.25, rootMargin: "0px 0px -8% 0px" });

    typeItems.forEach((element) => {
      if (element.dataset.motionTypePrepared === "true") return;
      const text = element.innerText;
      const lines = text.split("\n").map((line) => line.trim()).filter(Boolean);
      if (!lines.length) return;

      typographyOriginals.set(element, element.innerHTML);
      element.dataset.motionTypePrepared = "true";
      element.textContent = "";

      lines.forEach((line, index) => {
        const clip = document.createElement("span");
        clip.className = "premiumTextLine";
        const inner = document.createElement("span");
        inner.style.transitionDelay = `${index * 85}ms`;
        inner.textContent = line;
        clip.appendChild(inner);
        element.appendChild(clip);
      });

      typeObserver.observe(element);
    });

    const revealObserver = new IntersectionObserver((entries, observer) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const element = entry.target as HTMLElement;
        const index = Number(element.dataset.motionIndex || 0);
        const animation = element.animate(
          [
            { opacity: 0, transform: "translate3d(0, 26px, 0)" },
            { opacity: 1, transform: "translate3d(0, 0, 0)" }
          ],
          {
            duration: 760,
            delay: Math.min(index * 70, 280),
            easing: "cubic-bezier(.22,.65,.25,1)",
            fill: "both"
          }
        );
        animation.onfinish = () => animation.cancel();
        observer.unobserve(element);
      }
    }, { threshold: 0.14, rootMargin: "0px 0px -6% 0px" });

    revealItems.forEach((element, index) => {
      element.dataset.motionIndex = String(index % 4);
      revealObserver.observe(element);
    });

    const maskObserver = new IntersectionObserver((entries, observer) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const element = entry.target as HTMLElement;
        const animation = element.animate(
          [
            { clipPath: "inset(0 0 100% 0 round 18px)", opacity: 0.72 },
            { clipPath: "inset(0 0 0% 0 round 18px)", opacity: 1 }
          ],
          {
            duration: 920,
            easing: "cubic-bezier(.22,.65,.25,1)",
            fill: "both"
          }
        );
        animation.onfinish = () => animation.cancel();
        observer.unobserve(element);
      }
    }, { threshold: 0.12, rootMargin: "0px 0px -4% 0px" });

    maskItems.forEach((element) => maskObserver.observe(element));

    const lineObserver = new IntersectionObserver((entries, observer) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const element = entry.target as HTMLElement;
        element.classList.add("is-motion-line-in");
        observer.unobserve(element);
      }
    }, { threshold: 0.2, rootMargin: "0px 0px -8% 0px" });

    lineItems.forEach((element) => {
      element.classList.add("premiumLineHost");
      lineObserver.observe(element);
    });

    const depthCleanups: Array<() => void> = [];
    if (finePointer.matches) {
      depthItems.forEach((element) => {
        const onPointerMove = (event: PointerEvent) => {
          const rect = element.getBoundingClientRect();
          const x = ((event.clientX - rect.left) / Math.max(rect.width, 1)) * 100;
          const y = ((event.clientY - rect.top) / Math.max(rect.height, 1)) * 100;
          element.style.setProperty("--motion-x", `${x.toFixed(1)}%`);
          element.style.setProperty("--motion-y", `${y.toFixed(1)}%`);
          element.classList.add("is-motion-depth");
        };
        const onPointerLeave = () => {
          element.classList.remove("is-motion-depth");
          element.style.removeProperty("--motion-x");
          element.style.removeProperty("--motion-y");
        };

        element.addEventListener("pointermove", onPointerMove);
        element.addEventListener("pointerleave", onPointerLeave);
        depthCleanups.push(() => {
          element.removeEventListener("pointermove", onPointerMove);
          element.removeEventListener("pointerleave", onPointerLeave);
          onPointerLeave();
        });
      });
    }

    const hero = document.querySelector<HTMLElement>(".hero, .branchHero");
    const heroMedia = hero?.querySelector<HTMLElement>(".heroVideo, .branchHeroImage");
    const heroCopy = hero?.querySelector<HTMLElement>(".heroCopy, .branchHeroCopy");
    const header = document.querySelector<HTMLElement>(".siteHeader");
    const desktop = window.matchMedia("(min-width: 901px)");

    let pointerX = 0;
    let pointerY = 0;
    const heroPointerCleanups: Array<() => void> = [];

    let frame = 0;
    const updateScrollEffects = () => {
      frame = 0;
      const scrollY = window.scrollY;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pageProgress = Math.min(1, Math.max(0, scrollY / maxScroll));
      progressRef.current?.style.setProperty("--premium-scroll-progress", pageProgress.toFixed(4));
      header?.classList.toggle("is-scrolled", scrollY > 24);

      if (mainSurface && desktop.matches && toneSections.length) {
        const focus = scrollY + window.innerHeight * 0.5;
        let currentIndex = 0;
        for (let index = 0; index < toneSections.length; index += 1) {
          if (toneSections[index].element.offsetTop <= focus) currentIndex = index;
          else break;
        }

        const current = toneSections[currentIndex];
        const next = toneSections[Math.min(currentIndex + 1, toneSections.length - 1)];
        const start = current.element.offsetTop;
        const end = next.element.offsetTop > start ? next.element.offsetTop : start + Math.max(current.element.offsetHeight, 1);
        const raw = Math.min(1, Math.max(0, (focus - start) / Math.max(end - start, 1)));
        const eased = raw * raw * (3 - 2 * raw);

        const parseHex = (hex: string) => {
          const value = hex.replace("#", "");
          return [
            Number.parseInt(value.slice(0, 2), 16),
            Number.parseInt(value.slice(2, 4), 16),
            Number.parseInt(value.slice(4, 6), 16)
          ];
        };
        const from = parseHex(current.color);
        const to = parseHex(next.color);
        const mixed = from.map((value, index) => Math.round(value + (to[index] - value) * eased));
        mainSurface.style.backgroundColor = `rgb(${mixed[0]}, ${mixed[1]}, ${mixed[2]})`;
      }

      if (desktop.matches && finePointer.matches) {
        choreography.forEach(({ container, text, media }) => {
          const rect = container.getBoundingClientRect();
          if (rect.bottom < -80 || rect.top > window.innerHeight + 80) return;
          const center = rect.top + rect.height * 0.5;
          const normalized = Math.max(-1, Math.min(1, (center - window.innerHeight * 0.5) / Math.max(window.innerHeight, 1)));
          text.style.transform = `translate3d(0, ${(normalized * 10).toFixed(2)}px, 0)`;
          media.style.transform = `translate3d(0, ${(normalized * -12).toFixed(2)}px, 0)`;
        });
      }

      if (desktop.matches && finePointer.matches) {
        parallaxImages.forEach((image) => {
          const imageRect = image.getBoundingClientRect();
          if (imageRect.bottom < -80 || imageRect.top > window.innerHeight + 80) return;
          const center = imageRect.top + imageRect.height * 0.5;
          const viewportCenter = window.innerHeight * 0.5;
          const normalized = Math.max(-1, Math.min(1, (center - viewportCenter) / Math.max(window.innerHeight, 1)));
          image.style.objectPosition = `center calc(50% + ${(normalized * -7).toFixed(2)}%)`;
        });
      }

      if (!hero || !heroMedia || !desktop.matches) return;
      const rect = hero.getBoundingClientRect();
      const height = Math.max(hero.offsetHeight, 1);
      const progress = Math.min(1, Math.max(0, -rect.top / height));

      const mediaX = pointerX * 6;
      const mediaY = progress * 18 + pointerY * 4;
      heroMedia.style.transform = `translate3d(${mediaX.toFixed(2)}px, ${mediaY.toFixed(2)}px, 0) scale(${1.035 - progress * 0.025})`;
      if (heroCopy) {
        const copyX = pointerX * -2.5;
        const copyY = progress * 18 + pointerY * 2;
        heroCopy.style.transform = `translate3d(${copyX.toFixed(2)}px, calc(-50% - ${copyY.toFixed(2)}px), 0)`;
        heroCopy.style.opacity = String(1 - progress * 0.22);
      }
    };

    const requestUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateScrollEffects);
    };

    if (hero && finePointer.matches) {
      const onHeroPointerMove = (event: PointerEvent) => {
        const rect = hero.getBoundingClientRect();
        pointerX = Math.max(-1, Math.min(1, (event.clientX - (rect.left + rect.width * 0.5)) / Math.max(rect.width * 0.5, 1)));
        pointerY = Math.max(-1, Math.min(1, (event.clientY - (rect.top + rect.height * 0.5)) / Math.max(rect.height * 0.5, 1)));
        requestUpdate();
      };
      const onHeroPointerLeave = () => {
        pointerX = 0;
        pointerY = 0;
        requestUpdate();
      };

      hero.addEventListener("pointermove", onHeroPointerMove);
      hero.addEventListener("pointerleave", onHeroPointerLeave);
      heroPointerCleanups.push(() => {
        hero.removeEventListener("pointermove", onHeroPointerMove);
        hero.removeEventListener("pointerleave", onHeroPointerLeave);
      });
    }

    updateScrollEffects();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    return () => {
      typeObserver.disconnect();
      revealObserver.disconnect();
      maskObserver.disconnect();
      lineObserver.disconnect();
      lineItems.forEach((element) => element.classList.remove("premiumLineHost", "is-motion-line-in"));
      typographyOriginals.forEach((html, element) => {
        element.innerHTML = html;
        element.classList.remove("is-motion-type-in");
        delete element.dataset.motionTypePrepared;
      });
      choreography.forEach(({ text, media }) => {
        text.style.removeProperty("transform");
        media.style.removeProperty("transform");
      });
      if (mainSurface) mainSurface.style.backgroundColor = originalSurface;
      depthCleanups.forEach((cleanup) => cleanup());
      heroPointerCleanups.forEach((cleanup) => cleanup());
      parallaxImages.forEach((image) => image.style.removeProperty("object-position"));
      progressRef.current?.style.removeProperty("--premium-scroll-progress");
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      if (frame) window.cancelAnimationFrame(frame);
      heroMedia?.style.removeProperty("transform");
      heroCopy?.style.removeProperty("transform");
      heroCopy?.style.removeProperty("opacity");
      header?.classList.remove("is-scrolled");
    };
  }, [pathname]);

  return (
    <>
      <div className="premiumScrollProgress" ref={progressRef} aria-hidden="true" />
      <div className="premiumAmbientGrain" aria-hidden="true" />
      {routeRevealKey > 0 ? (
        <div className="premiumRouteReveal" key={routeRevealKey} aria-hidden="true">
          <span />
        </div>
      ) : null}
    </>
  );
}
