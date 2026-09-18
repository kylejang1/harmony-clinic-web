"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";

type LegalKind = "privacy" | "terms";
const LegalContext = createContext<{ open: (kind: LegalKind) => void } | null>(null);

const legalCopy: Record<LegalKind, { title: string; body: string[] }> = {
  privacy: {
    title: "개인정보처리방침",
    body: [
      "하모니 발달클리닉은 상담 및 서비스 제공에 필요한 범위에서 개인정보를 처리합니다.",
      "수집 항목, 이용 목적, 보유 기간, 제3자 제공 및 파기 절차는 실제 운영 정책 확정 후 본 문구를 법률 검토된 최종본으로 교체합니다.",
      "개인정보 관련 문의는 각 지점 또는 대표 연락처를 통해 접수할 수 있습니다."
    ]
  },
  terms: {
    title: "이용약관",
    body: [
      "본 웹사이트는 하모니 발달클리닉의 브랜드, 프로그램 및 지점 정보를 제공합니다.",
      "사이트에 게시된 의료·치료 관련 정보는 일반적인 안내이며 개별 상담이나 진단을 대체하지 않습니다.",
      "실제 서비스 이용 조건과 상담 절차는 각 지점의 안내를 따릅니다."
    ]
  }
};

export function LegalModalProvider({ children }: { children: ReactNode }) {
  const [kind, setKind] = useState<LegalKind | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (kind && !dialog.open) dialog.showModal();
    if (!kind && dialog.open) dialog.close();
  }, [kind]);

  return (
    <LegalContext.Provider value={{ open: setKind }}>
      {children}
      <dialog ref={dialogRef} className="legalDialog" onClose={() => setKind(null)} onClick={(event) => {
        if (event.target === dialogRef.current) setKind(null);
      }}>
        {kind ? (
          <div className="legalPanel">
            <button type="button" className="legalClose" onClick={() => setKind(null)} aria-label="닫기">×</button>
            <p className="eyebrow">LEGAL</p>
            <h2>{legalCopy[kind].title}</h2>
            <div className="legalBody">{legalCopy[kind].body.map((line) => <p key={line}>{line}</p>)}</div>
          </div>
        ) : null}
      </dialog>
    </LegalContext.Provider>
  );
}

export function LegalButtons() {
  const value = useContext(LegalContext);
  if (!value) return null;
  return (
    <div className="legalLinks">
      <button type="button" onClick={() => value.open("privacy")}>개인정보처리방침</button>
      <button type="button" onClick={() => value.open("terms")}>이용약관</button>
    </div>
  );
}
