"use client";

import Script from "next/script";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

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
  const [kakaoReady, setKakaoReady] = useState(false);
  const renderedRef = useRef(false);
  const fallbackSrc = useMemo(
    () => `https://maps.google.com/maps?q=${encodeURIComponent(address)}&t=&z=16&ie=UTF8&iwloc=&output=embed`,
    [address]
  );

  const detectRenderedMap = useCallback(() => {
    const container = document.getElementById(CONTAINER_ID);
    if (!container) return false;
    const hasMap = Boolean(
      container.querySelector(".wrap_map, .map, iframe, canvas") ||
      container.children.length > 1 ||
      (container.textContent && container.textContent.trim().length > 20)
    );
    if (hasMap) setKakaoReady(true);
    return hasMap;
  }, []);

  const render = useCallback(() => {
    if (!roughMap) return;
    const container = document.getElementById(CONTAINER_ID);
    const Lander = window.daum?.roughmap?.Lander;
    if (!container || !Lander || renderedRef.current) return;

    renderedRef.current = true;
    try {
      new Lander({
        timestamp: roughMap.timestamp,
        key: roughMap.key,
        mapHeight: "360"
      }).render();
      window.setTimeout(detectRenderedMap, 250);
      window.setTimeout(detectRenderedMap, 900);
      window.setTimeout(detectRenderedMap, 1800);
    } catch {
      setKakaoReady(false);
    }
  }, [detectRenderedMap, roughMap]);

  useEffect(() => {
    if (!roughMap) return;
    const container = document.getElementById(CONTAINER_ID);
    if (!container) return;

    const observer = new MutationObserver(detectRenderedMap);
    observer.observe(container, { childList: true, subtree: true });
    render();
    return () => observer.disconnect();
  }, [detectRenderedMap, render, roughMap]);

  return (
    <div className={`kakaoRoughMap ${kakaoReady ? "isKakaoReady" : "isFallback"}`} data-native-scroll="true">
      <div className="mapEmbedFallback" aria-hidden={kakaoReady}>
        <iframe title="지점 위치 지도" src={fallbackSrc} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </div>
      {roughMap ? <div id={CONTAINER_ID} className="root_daum_roughmap root_daum_roughmap_landing kakaoMapLayer" /> : null}
      {roughMap ? (
        <Script src="https://ssl.daumcdn.net/dmaps/map_js_init/roughmapLoader.js" strategy="afterInteractive" onLoad={render} onReady={render} />
      ) : null}
    </div>
  );
}
