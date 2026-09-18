import { NextResponse } from "next/server";
import { callPublicRpc, type InquiryThreadItem } from "../../../../../lib/boards";

export async function POST(request: Request) {
  try {
    const body = await request.json() as { inquiryId?: string; accessToken?: string };
    if (!body.inquiryId?.trim() || !body.accessToken?.trim()) {
      return NextResponse.json({ error: "문의번호와 접근코드를 입력해주세요." }, { status: 400 });
    }

    const thread = await callPublicRpc<InquiryThreadItem[]>("get_public_board_inquiry_thread", {
      p_inquiry_id: body.inquiryId.trim(),
      p_access_token: body.accessToken.trim()
    });

    return NextResponse.json(thread);
  } catch {
    return NextResponse.json({ error: "문의번호 또는 접근코드가 올바르지 않습니다." }, { status: 404 });
  }
}
