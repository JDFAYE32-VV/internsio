const KEY = "internsio_saved_listing_ids_v1";

function readIds(): string[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((x): x is string => typeof x === "string");
  } catch {
    return [];
  }
}

export function getSavedListingIds(): Set<string> {
  return new Set(readIds());
}

export function isListingSaved(id: string): boolean {
  return getSavedListingIds().has(id);
}

export function toggleSavedListing(id: string): boolean {
  const next = getSavedListingIds();
  if (next.has(id)) next.delete(id);
  else next.add(id);
  localStorage.setItem(KEY, JSON.stringify([...next]));
  return next.has(id);
}
