import { NextResponse } from "next/server";
import { callPublicRpc, HARMONY_LOCATIONS, HARMONY_TENANT_ID } from "../../../../lib/boards";

type CreateInquiryResult = {
  inquiry_id: string;
  access_token: string;
  created_at: string;
};

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  try {
    const body = await request.json() as {
      location?: "gangnam" | "daejeon";
      name?: string;
      email?: string;
      phone?: string;
      title?: string;
      content?: string;
    };

    const location = body.location && HARMONY_LOCATIONS[body.location];
    const email = body.email?.trim() ?? "";
    if (!location || !body.name?.trim() || !email || !isValidEmail(email) || !body.title?.trim() || !body.content?.trim()) {
      return NextResponse.json({ error: "필수 항목과 이메일 주소를 확인해주세요." }, { status: 400 });
    }

    const result = await callPublicRpc<CreateInquiryResult[]>("create_public_board_inquiry", {
      p_tenant_id: HARMONY_TENANT_ID,
      p_location_id: location.id,
      p_author_name: body.name.trim(),
      p_author_email: email,
      p_author_phone: body.phone?.trim() || null,
      p_title: body.title.trim(),
      p_content: body.content.trim()
    });

    const created = result[0];
    if (!created) {
      return NextResponse.json({ error: "문의 등록에 실패했습니다." }, { status: 500 });
    }

    return NextResponse.json({
      inquiry_id: created.inquiry_id,
      created_at: created.created_at
    });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "문의 등록에 실패했습니다." }, { status: 500 });
  }
}
