"use client";

import Script from "next/script";
import { useCallback, useEffect } from "react";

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

export function KakaoRoughMap() {
  const render = useCallback(() => {
    const container = document.getElementById(CONTAINER_ID);
    const Lander = window.daum?.roughmap?.Lander;
    if (!container || !Lander || container.dataset.rendered === "true") return;
    container.dataset.rendered = "true";
    new Lander({
      timestamp: "1646186688066",
      key: "29bje",
      mapWidth: "640",
      mapHeight: "420"
    }).render();
  }, []);

  useEffect(() => {
    render();
  }, [render]);

  return (
    <div className="kakaoRoughMap" data-native-scroll="true">
      <div id={CONTAINER_ID} className="root_daum_roughmap root_daum_roughmap_landing" />
      <Script
        src="https://ssl.daumcdn.net/dmaps/map_js_init/roughmapLoader.js"
        strategy="afterInteractive"
        onLoad={render}
        onReady={render}
      />
    </div>
  );
}
