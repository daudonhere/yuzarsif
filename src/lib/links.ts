export const UNDER_CONSTRUCTION_PATH = "/under-construction";

export function underConstructionHref(page: string): string {
  return `${UNDER_CONSTRUCTION_PATH}?page=${encodeURIComponent(page)}`;
}

export function isExternalHref(href: string): boolean {
  return href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:");
}
