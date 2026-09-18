import { centers } from "@harmony/content";
import { LegalModalProvider, SiteFooter, SiteHeader } from "@harmony/ui";

export default function LocationsPage() {
  return (
    <LegalModalProvider>
      <main>
        <div className="subHeader"><SiteHeader items={[
          { label: "HOME", href: "/" }, { label: "PROGRAM", href: "/programs" }, { label: "LOCATIONS", href: "#centers" }, { label: "CONTACT", href: "/#contact" }
        ]} /></div>
        <section className="programHero sectionShell"><p className="eyebrow">OUR CENTERS</p><h1>가까운 곳에서,<br />각자의 방식으로 함께합니다.</h1><p>하모니의 지점들은 같은 철학과 디자인 언어를 공유하면서도 치료사, 프로그램, 이벤트와 운영 정보는 각 지점이 독립적으로 운영합니다.</p></section>
        <section className="sectionShell locationsIndex" id="centers">
          {centers.map((center, index) => (
            <a href={center.href} className="locationIndexCard" key={center.slug}>
              <div className="locationIndexImage"><img src={center.image} alt={center.name} /></div>
              <div><span>{String(index+1).padStart(2,"0")} · {center.englishName}</span><h2>{center.name}</h2><p>{center.description}</p><b>센터 사이트 보기 →</b></div>
            </a>
          ))}
        </section>
        <SiteFooter />
      </main>
    </LegalModalProvider>
  );
}
