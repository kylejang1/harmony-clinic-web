"use client";

import { useEffect, useMemo, useRef, useState } from "react";

declare global {
  interface Window {
    daum?: {
      roughmap?: {
        Lander: new (config: Record<string, string>) => { render: () => void };
      };
    };
  }
}

const ROUGHMAP_LOADER = "https://ssl.daumcdn.net/dmaps/map_js_init/roughmapLoader.js";

export function KakaoRoughMap({
  address,
  roughMap
}: {
  address: string;
  roughMap?: { timestamp: string; key: string };
}) {
  const [status, setStatus] = useState<"loading" | "ready" | "error">(roughMap ? "loading" : "error");
  const renderedRef = useRef(false);
  const intervalRef = useRef<number | null>(null);
  const containerId = useMemo(
    () => roughMap ? `daumRoughmapContainer${roughMap.timestamp}` : "daumRoughmapContainerUnavailable",
    [roughMap]
  );
  const kakaoMapUrl = `https://map.kakao.com/link/search/${encodeURIComponent(address)}`;

  useEffect(() => {
    if (!roughMap) {
      setStatus("error");
      return;
    }

    let cancelled = false;
    let attempts = 0;

    const stopPolling = () => {
      if (intervalRef.current) {
        window.clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };

    const tryRender = () => {
      if (cancelled || renderedRef.current) return;

      const container = document.getElementById(containerId);
      const Lander = window.daum?.roughmap?.Lander;
      if (!container || !Lander) return;

      try {
        container.innerHTML = "";
        new Lander({
          timestamp: roughMap.timestamp,
          key: roughMap.key,
          mapHeight: "420"
        }).render();

        renderedRef.current = true;
        stopPolling();

        window.setTimeout(() => {
          if (!cancelled) setStatus("ready");
        }, 80);
      } catch {
        stopPolling();
        if (!cancelled) setStatus("error");
      }
    };

    const beginPolling = () => {
      tryRender();
      if (renderedRef.current) return;

      intervalRef.current = window.setInterval(() => {
        attempts += 1;
        tryRender();

        if (attempts >= 60 && !renderedRef.current) {
          stopPolling();
          if (!cancelled) setStatus("error");
        }
      }, 100);
    };

    const existing = document.querySelector<HTMLScriptElement>(`script[src="${ROUGHMAP_LOADER}"]`);
    if (existing) {
      beginPolling();
    } else {
      const script = document.createElement("script");
      script.src = ROUGHMAP_LOADER;
      script.async = true;
      script.charset = "UTF-8";
      script.className = "daum_roughmap_loader_script";
      script.addEventListener("load", beginPolling, { once: true });
      script.addEventListener("error", () => {
        if (!cancelled) setStatus("error");
      }, { once: true });
      document.body.appendChild(script);
    }

    return () => {
      cancelled = true;
      stopPolling();
    };
  }, [containerId, roughMap]);

  return (
    <div className={`kakaoRoughMap is-${status}`} data-native-scroll="true">
      {status !== "ready" ? (
        <div className="kakaoMapPlaceholder" aria-live="polite">
          <div>
            <p className="kakaoMapBadge">카카오맵</p>
            <h3>{status === "loading" ? "지도를 불러오는 중입니다." : "지도를 불러오지 못했습니다."}</h3>
            <p>{address}</p>
            {status === "error" ? (
              <a href={kakaoMapUrl} target="_blank" rel="noreferrer">카카오맵에서 위치 보기 ↗</a>
            ) : null}
          </div>
        </div>
      ) : null}

      {roughMap ? (
        <div id={containerId} className="root_daum_roughmap root_daum_roughmap_landing kakaoMapLayer" />
      ) : null}
    </div>
  );
}
