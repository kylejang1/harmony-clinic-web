"use client";

import { useEffect } from "react";

const SECTION_IDS = ["top", "about", "program", "process", "locations", "contact"] as const;

function clamp(value: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value));
}

function isTypingTarget(target: EventTarget | null) {
  return target instanceof Element && Boolean(target.closest("input, textarea, select, [contenteditable='true']"));
}

function isNativeTouchTarget(target: EventTarget | null) {
  return target instanceof Element && Boolean(target.closest("a, button, input, textarea, select, iframe, [data-native-scroll='true']"));
}

export function MainSectionPaging() {
  useEffect(() => {
    const desktopWheel = window.matchMedia("(min-width: 901px) and (pointer: fine)");
    const keyboardPaging = window.matchMedia("(min-width: 901px)");
    const mobileTouch = window.matchMedia("(max-width: 900px)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let locked = false;
    let wheelIntent = 0;
    let wheelIntentTimer = 0;
    let touchStartX = 0;
    let touchStartY = 0;
    let touchLastX = 0;
    let touchLastY = 0;
    let touchCaptured = false;

    const section = (id: string) => document.getElementById(id);

    const scrollToTop = (top: number) => {
      if (locked) return;
      locked = true;
      wheelIntent = 0;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
      window.setTimeout(() => {
        locked = false;
      }, 680);
    };

    const programMetrics = () => {
      const el = section("program");
      if (!el) return null;
      const count = Math.max(1, Number(el.dataset.programCount || 1));
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const progress = clamp((window.scrollY - el.offsetTop) / scrollable);
      const index = Math.min(count - 1, Math.floor(Math.min(.9999, progress) * count));
      return { el, count, scrollable, index };
    };

    const scrollToProgramStep = (index: number) => {
      const metrics = programMetrics();
      if (!metrics) return;
      const next = Math.max(0, Math.min(metrics.count - 1, index));
      scrollToTop(metrics.el.offsetTop + metrics.scrollable * ((next + .08) / metrics.count));
    };

    const move = (direction: -1 | 1) => {
      const elements = SECTION_IDS.map((id) => section(id)).filter((el): el is HTMLElement => Boolean(el));
      if (!elements.length) return;

      const y = window.scrollY;
      const tolerance = 34;
      const program = programMetrics();

      if (program) {
        const programStart = program.el.offsetTop;
        const programEnd = programStart + program.scrollable;
        const insideProgram = y >= programStart - tolerance && y <= programEnd + tolerance;

        if (insideProgram) {
          if (direction > 0) {
            if (program.index < program.count - 1) scrollToProgramStep(program.index + 1);
            else {
              const next = section("process");
              if (next) scrollToTop(next.offsetTop);
            }
          } else if (y <= programStart + tolerance || program.index === 0) {
            const previous = section("about");
            if (previous) scrollToTop(previous.offsetTop);
          } else {
            scrollToProgramStep(program.index - 1);
          }
          return;
        }
      }

      if (direction > 0) {
        const next = elements.find((el) => el.offsetTop > y + tolerance);
        if (next) scrollToTop(next.offsetTop);
        return;
      }

      const previous = [...elements].reverse().find((el) => el.offsetTop < y - tolerance);
      if (!previous) {
        scrollToTop(0);
        return;
      }

      if (previous.id === "program" && program) scrollToProgramStep(program.count - 1);
      else scrollToTop(previous.offsetTop);
    };

    const registerWheelIntent = (deltaY: number) => {
      window.clearTimeout(wheelIntentTimer);
      wheelIntent += deltaY;
      wheelIntentTimer = window.setTimeout(() => { wheelIntent = 0; }, 180);
      return Math.abs(wheelIntent) >= 42;
    };

    const onWheel = (event: WheelEvent) => {
      if (!desktopWheel.matches || reducedMotion.matches || isTypingTarget(event.target)) return;
      if (locked) {
        event.preventDefault();
        return;
      }
      const direction = Math.sign(event.deltaY) as -1 | 0 | 1;
      if (!direction || !registerWheelIntent(event.deltaY)) return;
      event.preventDefault();
      move(direction);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (!keyboardPaging.matches || reducedMotion.matches || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || isTypingTarget(event.target)) return;
      let direction: -1 | 0 | 1 = 0;
      if (event.key === "ArrowDown" || event.key === "PageDown" || (event.key === " " && !event.shiftKey)) direction = 1;
      if (event.key === "ArrowUp" || event.key === "PageUp" || (event.key === " " && event.shiftKey)) direction = -1;
      if (!direction) return;
      event.preventDefault();
      if (!locked) move(direction);
    };

    const onTouchStart = (event: TouchEvent) => {
      if (!mobileTouch.matches || reducedMotion.matches || event.touches.length !== 1 || isNativeTouchTarget(event.target)) {
        touchCaptured = false;
        return;
      }
      touchStartX = touchLastX = event.touches[0].clientX;
      touchStartY = touchLastY = event.touches[0].clientY;
      touchCaptured = true;
    };

    const onTouchMove = (event: TouchEvent) => {
      if (!touchCaptured || event.touches.length !== 1) return;
      touchLastX = event.touches[0].clientX;
      touchLastY = event.touches[0].clientY;
      const dx = touchLastX - touchStartX;
      const dy = touchLastY - touchStartY;
      if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx) * 1.15) event.preventDefault();
    };

    const onTouchEnd = () => {
      if (!touchCaptured || locked) {
        touchCaptured = false;
        return;
      }
      const dx = touchLastX - touchStartX;
      const dy = touchLastY - touchStartY;
      touchCaptured = false;
      if (Math.abs(dy) < 48 || Math.abs(dy) <= Math.abs(dx) * 1.15) return;
      move(dy < 0 ? 1 : -1);
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKeyDown, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("touchcancel", onTouchEnd, { passive: true });

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);
      window.clearTimeout(wheelIntentTimer);
    };
  }, []);

  return null;
}
