"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import type { InquiryThreadItem } from "../../lib/boards";

type CreatedInquiry = {
  inquiry_id: string;
  access_token: string;
  created_at: string;
};

function workflowLabel(value: string | null) {
  switch (value) {
    case "OPEN": return "접수";
    case "IN_PROGRESS": return "처리중";
    case "ANSWERED": return "답변완료";
    case "CLOSED": return "종료";
    default: return "접수";
  }
}

export function InquiryBoard() {
  const [tab, setTab] = useState<"write" | "lookup">("write");
  const [submitting, setSubmitting] = useState(false);
  const [created, setCreated] = useState<CreatedInquiry | null>(null);
  const [error, setError] = useState("");

  const [inquiryId, setInquiryId] = useState("");
  const [accessToken, setAccessToken] = useState("");
  const [thread, setThread] = useState<InquiryThreadItem[]>([]);
  const [lookupLoading, setLookupLoading] = useState(false);
  const [reply, setReply] = useState("");
  const [replyName, setReplyName] = useState("");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("harmony-last-inquiry");
      if (!saved) return;
      const parsed = JSON.parse(saved) as { inquiryId?: string; accessToken?: string };
      if (parsed.inquiryId) setInquiryId(parsed.inquiryId);
      if (parsed.accessToken) setAccessToken(parsed.accessToken);
    } catch {
      // Ignore invalid local data.
    }
  }, []);

  const root = useMemo(() => thread.find((item) => !item.parent_id) ?? thread[0], [thread]);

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

      const result = data as CreatedInquiry;
      setCreated(result);
      setInquiryId(result.inquiry_id);
      setAccessToken(result.access_token);
      window.localStorage.setItem("harmony-last-inquiry", JSON.stringify({
        inquiryId: result.inquiry_id,
        accessToken: result.access_token
      }));
      formElement.reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : "문의 등록에 실패했습니다.");
    } finally {
      setSubmitting(false);
    }
  }

  async function loadThread(event?: FormEvent) {
    event?.preventDefault();
    setLookupLoading(true);
    setError("");

    try {
      const response = await fetch("/api/boards/inquiry/thread", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ inquiryId, accessToken })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "문의를 찾지 못했습니다.");
      setThread(data as InquiryThreadItem[]);
      window.localStorage.setItem("harmony-last-inquiry", JSON.stringify({ inquiryId, accessToken }));
    } catch (err) {
      setThread([]);
      setError(err instanceof Error ? err.message : "문의를 찾지 못했습니다.");
    } finally {
      setLookupLoading(false);
    }
  }

  async function submitReply(event: FormEvent) {
    event.preventDefault();
    if (!reply.trim()) return;
    setLookupLoading(true);
    setError("");

    try {
      const response = await fetch("/api/boards/inquiry/reply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ inquiryId, accessToken, name: replyName, content: reply })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "답글 등록에 실패했습니다.");
      setReply("");
      await loadThread();
    } catch (err) {
      setError(err instanceof Error ? err.message : "답글 등록에 실패했습니다.");
      setLookupLoading(false);
    }
  }

  async function copyValue(value: string) {
    await navigator.clipboard.writeText(value);
  }

  return (
    <section className="inquiryBoard sectionShell">
      <div className="inquiryTabs">
        <button className={tab === "write" ? "isActive" : ""} type="button" onClick={() => setTab("write")}>문의 작성</button>
        <button className={tab === "lookup" ? "isActive" : ""} type="button" onClick={() => setTab("lookup")}>문의 조회</button>
      </div>

      {error ? <p className="inquiryError">{error}</p> : null}

      {tab === "write" ? (
        <div className="inquiryWriteLayout">
          <div className="inquiryGuide">
            <p className="eyebrow">PRIVATE BOARD</p>
            <h2>비회원으로<br />간단하게 문의하세요.</h2>
            <p>문의 내용은 공개되지 않습니다. 등록 후 발급되는 문의번호와 접근코드는 답변 조회에 필요하므로 보관해주세요.</p>
          </div>

          {created ? (
            <div className="inquirySuccess">
              <span>문의가 접수되었습니다.</span>
              <h2>{created.inquiry_id}</h2>
              <p>아래 접근코드와 문의번호를 함께 보관해주세요.</p>
              <div className="inquiryCredential">
                <small>접근코드</small>
                <code>{created.access_token}</code>
                <button type="button" onClick={() => copyValue(created.access_token)}>복사</button>
              </div>
              <button className="primaryButton" type="button" onClick={() => setTab("lookup")}>문의 조회로 이동 <span>→</span></button>
            </div>
          ) : (
            <form className="inquiryForm" onSubmit={submitInquiry}>
              <label><span>지점</span><select name="location" defaultValue="gangnam" required><option value="gangnam">강남 본점</option><option value="daejeon">대전 유성점</option></select></label>
              <div className="inquiryFormRow">
                <label><span>이름</span><input name="name" required maxLength={80} /></label>
                <label><span>이메일</span><input name="email" type="email" required maxLength={160} /></label>
              </div>
              <label><span>연락처 <em>선택</em></span><input name="phone" inputMode="tel" maxLength={40} /></label>
              <label><span>제목</span><input name="title" required maxLength={200} /></label>
              <label><span>문의 내용</span><textarea name="content" required rows={8} /></label>
              <button className="primaryButton" type="submit" disabled={submitting}>{submitting ? "등록 중…" : "문의 등록"} <span>→</span></button>
            </form>
          )}
        </div>
      ) : (
        <div className="inquiryLookupLayout">
          <form className="inquiryLookupForm inquiryLookupCompact" onSubmit={loadThread}>
            <div className="inquiryLookupIntro">
              <strong>문의 조회</strong>
              <span>문의번호와 접근코드를 입력해주세요.</span>
            </div>
            <label><span>문의번호</span><input value={inquiryId} onChange={(event) => setInquiryId(event.target.value)} placeholder="문의번호" required /></label>
            <label><span>접근코드</span><input value={accessToken} onChange={(event) => setAccessToken(event.target.value)} placeholder="접근코드" required /></label>
            <button type="submit" disabled={lookupLoading}>{lookupLoading ? "조회 중…" : "조회"}</button>
          </form>

          {thread.length ? (
            <div className="inquiryThread">
              <div className="inquiryThreadHeader">
                <div><span>{workflowLabel(root?.workflow_status ?? null)}</span><h2>{root?.title}</h2></div>
                <small>{inquiryId}</small>
              </div>
              <div className="inquiryMessages">
                {thread.map((item) => (
                  <article className={item.author_kind === "STAFF" ? "isStaff" : "isCustomer"} key={item.id}>
                    <header><b>{item.author_kind === "STAFF" ? "하모니 클리닉" : (item.author_name || "문의자")}</b><time>{new Intl.DateTimeFormat("ko-KR", { dateStyle: "medium", timeStyle: "short" }).format(new Date(item.created_at))}</time></header>
                    <p>{item.content}</p>
                  </article>
                ))}
              </div>
              {root?.workflow_status !== "CLOSED" ? (
                <form className="inquiryReplyForm" onSubmit={submitReply}>
                  <input placeholder="이름 (선택)" value={replyName} onChange={(event) => setReplyName(event.target.value)} />
                  <textarea placeholder="추가 문의 내용을 입력해주세요." rows={4} value={reply} onChange={(event) => setReply(event.target.value)} required />
                  <button type="submit" disabled={lookupLoading}>추가 문의 등록</button>
                </form>
              ) : null}
            </div>
          ) : null}
        </div>
      )}
    </section>
  );
}
