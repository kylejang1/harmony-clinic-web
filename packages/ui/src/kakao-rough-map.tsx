"use client";

import Script from "next/script";
import { useCallback, useEffect, useRef, useState } from "react";

declare global {
  interface Window {
    daum?: {
      roughmap?: {
        Lander: new (config: Record<string, string>) => { render: () => void };
      };
    };
  }
}

const CONTAINER_ID = "daumRoughmapContainer1646186688066";

export function KakaoRoughMap({
  address,
  roughMap
}: {
  address: string;
  roughMap?: { timestamp: string; key: string };
}) {
  const [status, setStatus] = useState<"loading" | "ready" | "error">(roughMap ? "loading" : "error");
  const renderedRef = useRef(false);
  const timeoutRef = useRef<number | null>(null);
  const kakaoMapUrl = `https://map.kakao.com/link/search/${encodeURIComponent(address)}`;

  const detectRenderedMap = useCallback(() => {
    const container = document.getElementById(CONTAINER_ID);
    if (!container) return false;

    const hasMap = Boolean(
      container.querySelector(".wrap_map, .map, iframe, canvas, img[src*='map']") ||
      container.querySelector(".wrap_controllers") ||
      container.children.length > 1
    );

    if (hasMap) {
      setStatus("ready");
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    }
    return hasMap;
  }, []);

  const render = useCallback(() => {
    if (!roughMap || renderedRef.current) return;

    const container = document.getElementById(CONTAINER_ID);
    const Lander = window.daum?.roughmap?.Lander;
    if (!container || !Lander) return;

    renderedRef.current = true;

    try {
      container.innerHTML = "";
      new Lander({
        timestamp: roughMap.timestamp,
        key: roughMap.key,
        mapHeight: "360"
      }).render();

      window.setTimeout(detectRenderedMap, 250);
      window.setTimeout(detectRenderedMap, 900);
      window.setTimeout(detectRenderedMap, 1800);

      timeoutRef.current = window.setTimeout(() => {
        if (!detectRenderedMap()) setStatus("error");
      }, 4200);
    } catch {
      setStatus("error");
    }
  }, [detectRenderedMap, roughMap]);

  useEffect(() => {
    if (!roughMap) {
      setStatus("error");
      return;
    }

    const container = document.getElementById(CONTAINER_ID);
    if (!container) return;

    const observer = new MutationObserver(detectRenderedMap);
    observer.observe(container, { childList: true, subtree: true });

    render();

    return () => {
      observer.disconnect();
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    };
  }, [detectRenderedMap, render, roughMap]);

  return (
    <div className={`kakaoRoughMap is-${status}`} data-native-scroll="true">
      {status !== "ready" ? (
        <div className="kakaoMapPlaceholder" aria-live="polite">
          <div>
            <p className="kakaoMapBadge">KAKAO MAP</p>
            <h3>{status === "loading" ? "카카오맵을 불러오는 중입니다." : "카카오맵을 불러오지 못했습니다."}</h3>
            <p>{address}</p>
            {status === "error" ? (
              <a href={kakaoMapUrl} target="_blank" rel="noreferrer">카카오맵에서 위치 보기 ↗</a>
            ) : null}
          </div>
        </div>
      ) : null}

      {roughMap ? (
        <>
          <div id={CONTAINER_ID} className="root_daum_roughmap root_daum_roughmap_landing kakaoMapLayer" />
          <Script
            src="https://ssl.daumcdn.net/dmaps/map_js_init/roughmapLoader.js"
            strategy="afterInteractive"
            onLoad={render}
            onReady={render}
            onError={() => setStatus("error")}
          />
        </>
      ) : null}
    </div>
  );
}
