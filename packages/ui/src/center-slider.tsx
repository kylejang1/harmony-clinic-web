"use client";

import { useEffect, useState } from "react";
import type { CenterSummary } from "@harmony/content";

export function CenterSlider({ centers }: { centers: CenterSummary[] }) {
  const [start, setStart] = useState(0);
  const [visibleCount, setVisibleCount] = useState(2);
  const [direction, setDirection] = useState<"next" | "prev">("next");

  useEffect(() => {
    const media = window.matchMedia("(max-width: 900px)");
    const sync = () => setVisibleCount(media.matches ? 1 : 2);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  const move = (delta: -1 | 1) => {
    setDirection(delta === 1 ? "next" : "prev");
    setStart((current) => (current + delta + centers.length) % centers.length);
  };

  const visible = Array.from({ length: Math.min(visibleCount, centers.length) }, (_, offset) => centers[(start + offset) % centers.length]);

  return (
    <div className="centerSlider">
      <div className="sliderControls" aria-label="지점 이동">
        <button type="button" onClick={() => move(-1)} aria-label="이전 지점">←</button>
        <button type="button" onClick={() => move(1)} aria-label="다음 지점">→</button>
      </div>
      <div className={`centerViewport ${direction === "next" ? "isNext" : "isPrev"}`} key={`${start}-${visibleCount}`}>
        {visible.map((center, offset) => (
          <a className="centerSlide" href={center.href} key={`${center.slug}-${offset}`}>
            <div className="centerImage">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={center.image} alt={center.name} loading="lazy" />
            </div>
            <div className="centerCopy">
              <span>{String(((start + offset) % centers.length) + 1).padStart(2, "0")} · {center.englishName}</span>
              <h3>{center.name}</h3>
              <p>{center.description}</p>
              <b>센터 보기 →</b>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
