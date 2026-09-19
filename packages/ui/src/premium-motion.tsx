"use client";

import { useEffect } from "react";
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

const MASK_SELECTORS = [
  ".branchSpaceCard > img",
  ".programHubCardMedia > img",
  ".programInfoMedia > img",
  ".programProcessGallery figure > img",
  ".centerImage img"
].join(",");

export function PremiumMotion() {
  const pathname = usePathname();

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    const revealItems = Array.from(document.querySelectorAll<HTMLElement>(REVEAL_SELECTORS));
    const maskItems = Array.from(document.querySelectorAll<HTMLElement>(MASK_SELECTORS));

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
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      if (frame) window.cancelAnimationFrame(frame);
      heroMedia?.style.removeProperty("transform");
      heroCopy?.style.removeProperty("transform");
      heroCopy?.style.removeProperty("opacity");
      header?.classList.remove("is-scrolled");
    };
  }, [pathname]);

  return null;
}
