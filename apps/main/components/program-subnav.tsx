import Link from "next/link";

export type ProgramSection = "overview" | "therapy" | "assessment" | "process";

const items: Array<{ key: ProgramSection; label: string; href: string }> = [
  { key: "overview", label: "PROGRAM", href: "/programs" },
  { key: "therapy", label: "THERAPY", href: "/programs/therapy" },
  { key: "assessment", label: "ASSESSMENT", href: "/programs/assessment" },
  { key: "process", label: "PROCESS", href: "/programs/process" }
];

export function ProgramSubnav({ active }: { active: ProgramSection }) {
  return (
    <nav className="programSubnav" aria-label="프로그램 메뉴">
      {items.map((item) => (
        <Link
          key={item.key}
          className={active === item.key ? "isActive" : ""}
          aria-current={active === item.key ? "page" : undefined}
          href={item.href}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
