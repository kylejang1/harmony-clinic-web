import { NextResponse } from "next/server";
import { callPublicRpc } from "../../../../../lib/boards";

export async function POST(request: Request) {
  try {
    const body = await request.json() as {
      inquiryId?: string;
      accessToken?: string;
      name?: string;
      content?: string;
    };

    if (!body.inquiryId?.trim() || !body.accessToken?.trim() || !body.content?.trim()) {
      return NextResponse.json({ error: "답글 내용을 확인해주세요." }, { status: 400 });
    }

    const replyId = await callPublicRpc<string>("reply_public_board_inquiry", {
      p_inquiry_id: body.inquiryId.trim(),
      p_access_token: body.accessToken.trim(),
      p_author_name: body.name?.trim() || null,
      p_content: body.content.trim()
    });

    return NextResponse.json({ replyId });
  } catch {
    return NextResponse.json({ error: "답글 등록에 실패했습니다." }, { status: 400 });
  }
}
