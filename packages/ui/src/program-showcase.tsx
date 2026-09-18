"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { BrandProgram } from "@harmony/content";

type ShowcaseProgram = BrandProgram & { image: string };

export function ProgramShowcase({ programs }: { programs: ShowcaseProgram[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const update = () => {
      const section = sectionRef.current;
      if (!section) return;
      const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
      const progress = Math.min(0.9999, Math.max(0, (window.scrollY - section.offsetTop) / scrollable));
      setActive(Math.min(programs.length - 1, Math.floor(progress * programs.length)));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [programs.length]);

  const jumpTo = (index: number) => {
    const section = sectionRef.current;
    if (!section) return;
    const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
    window.scrollTo({
      top: section.offsetTop + scrollable * ((index + 0.08) / programs.length),
      behavior: "smooth"
    });
  };

  const program = programs[active];

  return (
    <section className="programScroll" id="program" ref={sectionRef} data-program-count={programs.length} data-header-theme="light" data-nav-key="#program">
      <div className="programSticky sectionShell">
        <div className="programMeta">
          <p className="eyebrow">OUR PROGRAM</p>
          <div className="programIndex"><strong>{String(active + 1).padStart(2, "0")}</strong><span>/ {String(programs.length).padStart(2, "0")}</span></div>
          <h2>{program.title}</h2>
          <p className="programEnglish">{program.english}</p>
          <p className="programDescription">{program.summary}</p>
          <Link className="programMore" href="/programs">프로그램 전체 보기 <span>→</span></Link>
        </div>
        <div className="programVisual" aria-live="polite">
          {programs.map((item, index) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={item.slug} className={`programImage ${index === active ? "isActive" : ""}`} src={item.image} alt={item.title} />
          ))}
        </div>
        <ol className="programNav" aria-label="프로그램 선택">
          {programs.map((item, index) => (
            <li key={item.slug} className={index === active ? "isActive" : ""}>
              <button type="button" onClick={() => jumpTo(index)}><span>{String(index + 1).padStart(2, "0")}</span>{item.title}</button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
