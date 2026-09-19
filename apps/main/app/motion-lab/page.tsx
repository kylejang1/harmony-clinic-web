import type { Metadata } from "next";
import { SiteFooter } from "@harmony/ui";
import { SubpageHeader } from "../../components/subpage-header";
import { MotionLabClient } from "./motion-lab-client";

export const metadata: Metadata = {
  title: "Motion Lab | Harmony Clinic",
  description: "Harmony Clinic animation experiment page",
  robots: {
    index: false,
    follow: false
  }
};

export default function MotionLabPage() {
  return (
    <main className="motionLabPage">
      <SubpageHeader label="MOTION LAB" />

      <section className="motionLabIntro sectionShell">
        <p className="eyebrow">EXPERIMENTAL MOTION</p>
        <h1>고급 효과를 실제 Harmony 이미지로 비교합니다.</h1>
        <p>
          현재 사이트에는 포함하지 않은 실험용 효과입니다. CSS 기반부터 WebGL shader까지
          같은 디자인 톤 안에서 어느 정도 차이가 나는지 확인할 수 있습니다.
        </p>
      </section>

      <div className="sectionShell">
        <MotionLabClient />
      </div>

      <SiteFooter />
    </main>
  );
}
