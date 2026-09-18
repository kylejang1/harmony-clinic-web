"use client";

import { useRef } from "react";
import type { CenterSummary } from "@harmony/content";

export function CenterSlider({ centers }: { centers: CenterSummary[] }) {
  const rail = useRef<HTMLDivElement>(null);
  const move = (direction: -1 | 1) => rail.current?.scrollBy({ left: direction * Math.max(360, rail.current.clientWidth * .72), behavior: "smooth" });

  return (
    <div className="centerSlider">
      <div className="sliderControls" aria-label="지점 이동">
        <button type="button" onClick={() => move(-1)} aria-label="이전 지점">←</button>
        <button type="button" onClick={() => move(1)} aria-label="다음 지점">→</button>
      </div>
      <div className="centerRail" ref={rail}>
        {centers.map((center, index) => (
          <a className="centerSlide" href={center.href} key={center.slug}>
            <div className="centerImage">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={center.image} alt={center.name} />
            </div>
            <div className="centerCopy">
              <span>{String(index + 1).padStart(2, "0")} · {center.englishName}</span>
              <h3>{center.name}</h3>
              <p>{center.description}</p>
              <b>EXPLORE CENTER →</b>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
