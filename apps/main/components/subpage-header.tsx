import Link from "next/link";

export function SubpageHeader({ label }: { label: string }) {
  return (
    <header className="subpageHeader">
      <Link href="/" className="subpageBrand" aria-label="하모니 메인으로">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo-approved.webp" alt="하모니 발달클리닉" />
      </Link>
      <div className="subpageHeaderSide">
        <span>{label}</span>
        <Link href="/" className="subpageHomeLink"><span aria-hidden="true">←</span> 메인으로</Link>
      </div>
    </header>
  );
}
