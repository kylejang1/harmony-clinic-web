"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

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

    const revealItems = Array.from(document.querySelectorAll<HTMLElement>(REVEAL_SELECTORS));
    const maskItems = Array.from(document.querySelectorAll<HTMLElement>(MASK_SELECTORS));
    const lineItems = Array.from(document.querySelectorAll<HTMLElement>(LINE_SELECTORS));
    const depthItems = Array.from(document.querySelectorAll<HTMLElement>(DEPTH_SELECTORS));
    const parallaxImages = Array.from(document.querySelectorAll<HTMLImageElement>(PARALLAX_IMAGE_SELECTORS));
    const finePointer = window.matchMedia("(min-width: 901px) and (pointer: fine)");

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

    let frame = 0;
    const updateScrollEffects = () => {
      frame = 0;
      const scrollY = window.scrollY;
      header?.classList.toggle("is-scrolled", scrollY > 24);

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

      heroMedia.style.transform = `translate3d(0, ${progress * 18}px, 0) scale(${1.035 - progress * 0.025})`;
      if (heroCopy) {
        heroCopy.style.transform = `translateY(calc(-50% - ${progress * 18}px))`;
        heroCopy.style.opacity = String(1 - progress * 0.22);
      }
    };

    const requestUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateScrollEffects);
    };

    updateScrollEffects();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    return () => {
      revealObserver.disconnect();
      maskObserver.disconnect();
      lineObserver.disconnect();
      lineItems.forEach((element) => element.classList.remove("premiumLineHost", "is-motion-line-in"));
      depthCleanups.forEach((cleanup) => cleanup());
      parallaxImages.forEach((image) => image.style.removeProperty("object-position"));
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      if (frame) window.cancelAnimationFrame(frame);
      heroMedia?.style.removeProperty("transform");
      heroCopy?.style.removeProperty("transform");
      heroCopy?.style.removeProperty("opacity");
      header?.classList.remove("is-scrolled");
    };
  }, [pathname]);

  return routeRevealKey > 0 ? (
    <div className="premiumRouteReveal" key={routeRevealKey} aria-hidden="true">
      <span />
    </div>
  ) : null;
}
