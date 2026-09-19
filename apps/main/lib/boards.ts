export const SUPABASE_URL = "https://tugoiabdqmhkztjencew.supabase.co";
export const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_qCR0pj4YIbJAd4hLlIPPMA_Un_cNYGU";

export const HARMONY_TENANT_ID = "6cc00b31-8607-4d3c-89ab-ac203f6d2fd1";

export const HARMONY_LOCATIONS = {
  gangnam: {
    id: "0d9269fb-10fa-47bb-995e-43b6589bd98c",
    name: "강남 본점",
    path: "/gangnam"
  },
  daejeon: {
    id: "f2ff9db5-faed-41b7-b85f-f428bdc85c76",
    name: "대전 유성점",
    path: "/daejeon"
  }
} as const;

export type PublicBoardType = "NOTICE" | "EVENT" | "POPUP";

export type PublicBoardRecord = {
  id: string;
  location_id: string | null;
  board_type: PublicBoardType;
  title: string;
  content: string;
  is_pinned: boolean;
  published_at: string | null;
  expires_at: string | null;
  created_at: string;
  metadata: Record<string, unknown>;
};

export type PublicEventMetadata = {
  imageUrl: string | null;
  startsAt: string | null;
  endsAt: string | null;
  ctaLabel: string | null;
  ctaHref: string | null;
};

export type PublicPopupMetadata = {
  imageUrl: string | null;
  targetPaths: string[];
  ctaLabel: string | null;
  ctaHref: string | null;
  dismissDays: number;
  priority: number;
};

export type InquiryThreadItem = {
  id: string;
  parent_id: string | null;
  title: string;
  content: string;
  author_name: string | null;
  author_kind: "CUSTOMER" | "STAFF";
  workflow_status: string | null;
  created_at: string;
};

function publicHeaders() {
  return {
    apikey: SUPABASE_PUBLISHABLE_KEY,
    "Content-Type": "application/json"
  };
}

function metadataString(metadata: Record<string, unknown>, key: string) {
  const value = metadata[key];
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

function metadataNumber(metadata: Record<string, unknown>, key: string, fallback: number) {
  const value = metadata[key];
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}

function popupDefaultPaths(locationId: string | null) {
  if (locationId === HARMONY_LOCATIONS.gangnam.id) return ["/gangnam*"];
  if (locationId === HARMONY_LOCATIONS.daejeon.id) return ["/daejeon*"];
  return ["*"];
}

export function getEventMetadata(board: PublicBoardRecord): PublicEventMetadata {
  return {
    imageUrl: metadataString(board.metadata, "image_url"),
    startsAt: metadataString(board.metadata, "event_starts_at"),
    endsAt: metadataString(board.metadata, "event_ends_at"),
    ctaLabel: metadataString(board.metadata, "cta_label"),
    ctaHref: metadataString(board.metadata, "cta_href")
  };
}

export function getPopupMetadata(board: PublicBoardRecord): PublicPopupMetadata {
  const rawPaths = board.metadata.target_paths;
  const targetPaths = Array.isArray(rawPaths)
    ? rawPaths.filter((value): value is string => typeof value === "string" && Boolean(value.trim())).map((value) => value.trim())
    : [];

  return {
    imageUrl: metadataString(board.metadata, "image_url"),
    targetPaths: targetPaths.length ? targetPaths : popupDefaultPaths(board.location_id),
    ctaLabel: metadataString(board.metadata, "cta_label"),
    ctaHref: metadataString(board.metadata, "cta_href"),
    dismissDays: Math.max(0, metadataNumber(board.metadata, "dismiss_days", 1)),
    priority: metadataNumber(board.metadata, "priority", 0)
  };
}

export function getLocationLabel(locationId: string | null) {
  if (!locationId) return "전체";
  if (locationId === HARMONY_LOCATIONS.gangnam.id) return HARMONY_LOCATIONS.gangnam.name;
  if (locationId === HARMONY_LOCATIONS.daejeon.id) return HARMONY_LOCATIONS.daejeon.name;
  return "지점";
}

export async function fetchPublicBoards(
  type: PublicBoardType,
  locationId?: string | null,
  includeTenantWide = false
) {
  const params = new URLSearchParams({
    select: "id,location_id,board_type,title,content,is_pinned,published_at,expires_at,created_at,metadata",
    board_type: `eq.${type}`,
    parent_id: "is.null",
    visibility: "eq.PUBLIC",
    status: "eq.ACTIVE",
    order: "is_pinned.desc,published_at.desc.nullslast,created_at.desc"
  });

  if (locationId) {
    if (includeTenantWide) {
      params.set("or", `(location_id.is.null,location_id.eq.${locationId})`);
    } else {
      params.set("location_id", `eq.${locationId}`);
    }
  }

  const response = await fetch(`${SUPABASE_URL}/rest/v1/boards?${params.toString()}`, {
    headers: publicHeaders(),
    cache: "no-store"
  });

  if (!response.ok) throw new Error(`게시판을 불러오지 못했습니다. (${response.status})`);
  return await response.json() as PublicBoardRecord[];
}

export async function fetchPublicBoard(id: string, type: PublicBoardType) {
  const params = new URLSearchParams({
    select: "id,location_id,board_type,title,content,is_pinned,published_at,expires_at,created_at,metadata",
    id: `eq.${id}`,
    board_type: `eq.${type}`,
    parent_id: "is.null",
    visibility: "eq.PUBLIC",
    status: "eq.ACTIVE",
    limit: "1"
  });

  const response = await fetch(`${SUPABASE_URL}/rest/v1/boards?${params.toString()}`, {
    headers: publicHeaders(),
    cache: "no-store"
  });

  if (!response.ok) return null;
  const rows = await response.json() as PublicBoardRecord[];
  return rows[0] ?? null;
}

export async function callPublicRpc<T>(name: string, body: Record<string, unknown>) {
  const response = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${name}`, {
    method: "POST",
    headers: publicHeaders(),
    body: JSON.stringify(body),
    cache: "no-store"
  });

  const text = await response.text();
  if (!response.ok) {
    let message = "요청을 처리하지 못했습니다.";
    try {
      const parsed = JSON.parse(text) as { message?: string };
      if (parsed.message) message = parsed.message;
    } catch {
      // Keep the user-facing fallback.
    }
    throw new Error(message);
  }

  return (text ? JSON.parse(text) : null) as T;
}
