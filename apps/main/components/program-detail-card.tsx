import type { BrandProgram } from "@harmony/content";

export function ProgramDetailCard({
  program,
  image,
  index,
  featured = false
}: {
  program: BrandProgram;
  image?: string;
  index: number;
  featured?: boolean;
}) {
  const className = ["programInfoCard", featured ? "isFeatured" : ""].filter(Boolean).join(" ");
  const imageSrc = image || "/centers/gangnam-space-3.webp";

  return (
    <details className={className} id={program.slug}>
      <summary>
        <div className="programInfoMedia">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={imageSrc} alt="" />
          <span>{String(index + 1).padStart(2, "0")}</span>
        </div>
        <div className="programInfoSummary">
          <p className="eyebrow">{program.english}</p>
          <h3>{program.title}</h3>
          <p>{program.summary}</p>
          <b>
            <span>상세 내용</span>
            <i aria-hidden="true">+</i>
          </b>
        </div>
      </summary>

      <div className="programInfoBody">
        {program.detail?.map((section) => (
          <section key={section.title}>
            <h4>{section.title}</h4>
            <div>
              {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {section.items?.length ? (
                <ul>
                  {section.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              ) : null}
            </div>
          </section>
        ))}
        {program.source ? <p className="programSource">출처: {program.source}</p> : null}
      </div>
    </details>
  );
}
