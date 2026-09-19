import Link from "next/link";
import { brandContact, therapyProcess } from "@harmony/content";
import { LegalModalProvider, SiteFooter } from "@harmony/ui";
import { ProgramSubnav } from "../../../components/program-subnav";
import { SubpageHeader } from "../../../components/subpage-header";

export default function ProgramProcessPage() {
  return (
    <LegalModalProvider>
      <main className="programSubpage">
        <SubpageHeader label="PROGRAM" />
        <ProgramSubnav active="process" />

        <section className="programProcessHero sectionShell">
          <div>
            <p className="eyebrow">PROCESS</p>
            <h1>치료 과정 안내</h1>
            <p>상담 문의부터 평가와 계획 수립, 치료 진행, 종결까지 한 흐름으로 이어집니다.</p>
          </div>
          <div className="programProcessHeroImage">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/centers/gangnam.webp" alt="" />
          </div>
        </section>

        <section className="programProcessSteps sectionShell">
          <header>
            <p className="eyebrow">6 STEP PROCESS</p>
            <h2>각 단계에서 무엇을 하는지 확인하세요.</h2>
          </header>

          <ol>
            {therapyProcess.map((step, index) => (
              <li key={step.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="programProcessGallery sectionShell">
          <div className="programProcessGalleryLead">
            <p className="eyebrow">HARMONY SPACE</p>
            <h2>상담과 검사, 치료가 각각의 목적에 맞는 공간에서 진행됩니다.</h2>
          </div>
          <div className="programProcessGalleryGrid">
            <figure>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/centers/daejeon-space-1.webp" alt="" />
              <figcaption><span>01</span>상담</figcaption>
            </figure>
            <figure>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/centers/gangnam-space-2.webp" alt="" />
              <figcaption><span>02</span>검사</figcaption>
            </figure>
            <figure>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/centers/gangnam-space-3.webp" alt="" />
              <figcaption><span>03</span>치료</figcaption>
            </figure>
          </div>
        </section>

        <section className="programProcessInquiry">
          <div className="sectionShell">
            <div>
              <p className="eyebrow">START HERE</p>
              <h2>첫 단계는 상담 문의입니다.</h2>
              <p>현재 고민과 궁금한 점을 남겨주시면 확인 후 입력하신 이메일로 회신합니다.</p>
            </div>
            <div>
              <Link href="/inquiry">1:1 문의 <span>→</span></Link>
              <a href={"mailto:" + brandContact.email}>{brandContact.email}</a>
            </div>
          </div>
        </section>

        <SiteFooter />
      </main>
    </LegalModalProvider>
  );
}
