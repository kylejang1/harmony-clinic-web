import { getEventMetadata, getLocationLabel, type PublicBoardRecord } from "./boards";
import { websiteHtmlToText } from "./public-html";

function formatDateTime(value: string) {
  return new Intl.DateTimeFormat("ko-KR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date(value));
}

function formatNoticeDate(value: string) {
  return new Intl.DateTimeFormat("ko-KR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(new Date(value));
}

export function formatEventPeriod(board: PublicBoardRecord) {
  const metadata = getEventMetadata(board);

  if (metadata.startsAt && metadata.endsAt) {
    return `${formatDateTime(metadata.startsAt)} ~ ${formatDateTime(metadata.endsAt)}`;
  }

  if (metadata.startsAt) return formatDateTime(metadata.startsAt);
  return formatDateTime(board.published_at ?? board.created_at);
}

export function toBranchEvent(board: PublicBoardRecord) {
  return {
    title: board.title,
    label: getLocationLabel(board.location_id),
    period: formatEventPeriod(board),
    summary: websiteHtmlToText(board.content).slice(0, 130),
    href: `/events/${board.id}`
  };
}

export function toBranchNotice(board: PublicBoardRecord) {
  return {
    title: board.title,
    label: getLocationLabel(board.location_id),
    date: formatNoticeDate(board.published_at ?? board.created_at),
    summary: websiteHtmlToText(board.content).slice(0, 110),
    href: `/notices/${board.id}`
  };
}
