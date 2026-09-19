const ALLOWED_TAGS = new Set([
  "p", "div", "br", "h2", "h3", "h4",
  "strong", "b", "em", "i", "u", "s", "span", "sub", "sup",
  "ul", "ol", "li", "blockquote", "a", "hr", "img",
  "figure", "figcaption", "table", "thead", "tbody", "tr", "th", "td",
  "pre", "code",
]);

const VOID_TAGS = new Set(["br", "hr", "img"]);
const DANGEROUS_BLOCK_PATTERN = /<\s*(script|style|iframe|object|embed|svg|math|form|input|button|select|textarea|link|meta|base)\b[^>]*>[\s\S]*?<\s*\/\s*\1\s*>/gi;
const DANGEROUS_TAG_PATTERN = /<\s*\/?\s*(script|style|iframe|object|embed|svg|math|form|input|button|select|textarea|link|meta|base)\b[^>]*>/gi;

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function escapeAttribute(value: string) {
  return escapeHtml(value).replaceAll(String.fromCharCode(96), "&#96;");
}

function decodeUrlProbe(value: string) {
  return value
    .replace(/&(?:#x0*3a|#0*58|colon);/gi, ":")
    .replace(/&(?:#x0*9|#0*9|tab|newline);/gi, "")
    .replace(/[\u0000-\u0020\u007f-\u009f]/g, "")
    .toLowerCase();
}

function sanitizeHref(value: string) {
  const trimmed = value.trim();
  if (!trimmed) return null;
  const probe = decodeUrlProbe(trimmed);

  if (
    probe.startsWith("/") ||
    probe.startsWith("#") ||
    probe.startsWith("./") ||
    probe.startsWith("../") ||
    probe.startsWith("http://") ||
    probe.startsWith("https://") ||
    probe.startsWith("mailto:") ||
    probe.startsWith("tel:")
  ) {
    return trimmed;
  }

  if (!probe.includes(":")) return trimmed;
  return null;
}

function sanitizeImageSrc(value: string) {
  const trimmed = value.trim();
  if (!trimmed) return null;
  const probe = decodeUrlProbe(trimmed);

  if (
    probe.startsWith("/") ||
    probe.startsWith("./") ||
    probe.startsWith("../") ||
    probe.startsWith("http://") ||
    probe.startsWith("https://")
  ) {
    return trimmed;
  }

  return null;
}

function readAttribute(token: string, name: string) {
  const escapedName = name.replace(/[.*+?^$()|[\]\\{}]/g, "\\$&");
  const pattern = new RegExp(
    "\\s" + escapedName + "\\s*=\\s*(?:\"([^\"]*)\"|'([^']*)'|([^\\s\"'=<>]+))",
    "i",
  );
  const match = token.match(pattern);
  return match?.[1] ?? match?.[2] ?? match?.[3] ?? null;
}

function sanitizeIntegerAttribute(token: string, name: string) {
  const raw = readAttribute(token, name);
  if (!raw || !/^\d{1,2}$/.test(raw)) return null;
  const value = Number(raw);
  return value >= 1 && value <= 20 ? String(value) : null;
}

function sanitizeTag(token: string) {
  if (/^<!/i.test(token)) return "";

  const closing = /^<\s*\//.test(token);
  const nameMatch = token.match(/^<\s*\/?\s*([a-z0-9-]+)/i);
  if (!nameMatch) return "";

  const name = nameMatch[1].toLowerCase();
  if (!ALLOWED_TAGS.has(name)) return "";
  if (closing) return VOID_TAGS.has(name) ? "" : "</" + name + ">";

  if (name === "a") {
    const href = sanitizeHref(readAttribute(token, "href") ?? "");
    const title = readAttribute(token, "title");
    const target = readAttribute(token, "target") === "_blank" ? "_blank" : null;
    const attrs = [
      href ? 'href="' + escapeAttribute(href) + '"' : "",
      title ? 'title="' + escapeAttribute(title) + '"' : "",
      target ? 'target="_blank"' : "",
      target ? 'rel="noopener noreferrer"' : "",
    ].filter(Boolean);
    return "<a" + (attrs.length ? " " + attrs.join(" ") : "") + ">";
  }

  if (name === "img") {
    const src = sanitizeImageSrc(readAttribute(token, "src") ?? "");
    if (!src) return "";
    const alt = readAttribute(token, "alt") ?? "";
    const title = readAttribute(token, "title");
    return '<img src="' + escapeAttribute(src) + '" alt="' + escapeAttribute(alt) + '"' +
      (title ? ' title="' + escapeAttribute(title) + '"' : "") + ' loading="lazy">';
  }

  if (name === "td" || name === "th") {
    const colspan = sanitizeIntegerAttribute(token, "colspan");
    const rowspan = sanitizeIntegerAttribute(token, "rowspan");
    const attrs = [
      colspan ? 'colspan="' + colspan + '"' : "",
      rowspan ? 'rowspan="' + rowspan + '"' : "",
    ].filter(Boolean);
    return "<" + name + (attrs.length ? " " + attrs.join(" ") : "") + ">";
  }

  return "<" + name + ">";
}

function plainTextToHtml(value: string) {
  const normalized = value.replace(/\r\n?/g, "\n").trim();
  if (!normalized) return "";

  return normalized
    .split(/\n{2,}/)
    .map((paragraph) => "<p>" + escapeHtml(paragraph).replaceAll("\n", "<br>") + "</p>")
    .join("");
}

function hasHtmlTag(value: string) {
  return /<\s*\/?\s*[a-z][^>]*>/i.test(value);
}

export function sanitizeWebsiteHtml(value: string) {
  const source = hasHtmlTag(value) ? value : plainTextToHtml(value);
  return source
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(DANGEROUS_BLOCK_PATTERN, "")
    .replace(DANGEROUS_TAG_PATTERN, "")
    .replace(/<[^>]*>/g, sanitizeTag)
    .trim();
}

function decodeTextEntities(value: string) {
  return value
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&#(\d+);/g, (_, code: string) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code: string) => String.fromCodePoint(Number.parseInt(code, 16)));
}

export function websiteHtmlToText(value: string) {
  const sanitized = sanitizeWebsiteHtml(value)
    .replace(/<\s*br\s*\/?>/gi, " ")
    .replace(/<\s*\/\s*(p|div|h2|h3|h4|li|blockquote|figure|figcaption|tr|pre)\s*>/gi, " ")
    .replace(/<[^>]*>/g, " ");

  return decodeTextEntities(sanitized).replace(/\s+/g, " ").trim();
}

export function hasVisibleWebsiteHtml(value: string) {
  const sanitized = sanitizeWebsiteHtml(value);
  return websiteHtmlToText(sanitized).length > 0 || /<img\b/i.test(sanitized);
}
