"use client";

import { FormEvent, useState } from "react";
import type { CommunityLocation } from "../../components/board-header";

type CreatedInquiry = {
  inquiry_id: string;
  created_at: string;
};

export function InquiryBoard({
  defaultLocation
}: {
  defaultLocation?: CommunityLocation;
}) {
  const [submitting, setSubmitting] = useState(false);
  const [created, setCreated] = useState<CreatedInquiry | null>(null);
  const [error, setError] = useState("");

  async function submitInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const payload = {
      location: String(form.get("location") || ""),
      name: String(form.get("name") || ""),
      email: String(form.get("email") || ""),
      phone: String(form.get("phone") || ""),
      title: String(form.get("title") || ""),
      content: String(form.get("content") || "")
    };

    try {
      const response = await fetch("/api/boards/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "문의 등록에 실패했습니다.");

      setCreated(data as CreatedInquiry);
      formElement.reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : "문의 등록에 실패했습니다.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="inquiryBoard sectionShell">
      {error ? <p className="inquiryError">{error}</p> : null}

      <div className="inquiryWriteLayout">
        <div className="inquiryGuide">
          <p className="eyebrow">PRIVATE INQUIRY</p>
          <h2>필요한 내용을<br />편하게 남겨주세요.</h2>
          <p>문의 내용은 공개되지 않습니다. 관리자가 확인한 뒤 입력한 이메일 주소로 직접 회신합니다.</p>
          <div className="inquiryReplyGuide">
            <span>01</span><p>문의 내용을 작성합니다.</p>
            <span>02</span><p>관리자가 내용을 확인합니다.</p>
            <span>03</span><p>입력한 이메일로 답변을 받습니다.</p>
          </div>
        </div>

        {created ? (
          <div className="inquirySuccess inquirySuccessSimple">
            <span>문의 접수 완료</span>
            <h2>문의가 정상적으로 접수되었습니다.</h2>
            <p>관리자가 내용을 확인한 후 작성하신 이메일 주소로 답변드리겠습니다.</p>
            <button className="primaryButton" type="button" onClick={() => setCreated(null)}>새 문의 작성 <span>→</span></button>
          </div>
        ) : (
          <form className="inquiryForm" onSubmit={submitInquiry}>
            <label>
              <span>지점</span>
              <select name="location" defaultValue={defaultLocation ?? "gangnam"} required>
                <option value="gangnam">강남 본점</option>
                <option value="daejeon">대전 유성점</option>
              </select>
            </label>
            <div className="inquiryFormRow">
              <label><span>이름</span><input name="name" required maxLength={80} /></label>
              <label><span>이메일 <em>필수</em></span><input name="email" type="email" required maxLength={160} autoComplete="email" /></label>
            </div>
            <label><span>전화번호 <em>선택</em></span><input name="phone" type="tel" inputMode="tel" autoComplete="tel" maxLength={40} /></label>
            <label><span>제목</span><input name="title" required maxLength={200} /></label>
            <label><span>문의 내용</span><textarea name="content" required rows={8} /></label>
            <button className="primaryButton" type="submit" disabled={submitting}>{submitting ? "등록 중…" : "문의 등록"} <span>→</span></button>
          </form>
        )}
      </div>
    </section>
  );
}
