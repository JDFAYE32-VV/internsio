import type { Listing } from "./types";
import { MOCK_STUDENT } from "./mockData";

export function escapeHtml(s: string): string {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function formatShortDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
}

export function formatDateTime(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export function matchExplanation(listing: Listing): string {
  const bits: string[] = [];
  const skillOverlap = listing.skills.filter((s) => MOCK_STUDENT.skills.includes(s));
  if (skillOverlap.length) bits.push(`shared skills (${skillOverlap.slice(0, 2).join(", ")})`);
  const interestHit = MOCK_STUDENT.interests.some((i) =>
    listing.tags.some((t) => t.toLowerCase().includes(i.slice(0, 4).toLowerCase())),
  );
  if (interestHit) bits.push("interests that line up with this role");
  if (MOCK_STUDENT.preferredIndustries.includes(listing.industry))
    bits.push("preferred industry alignment");
  if (listing.remote === "remote" || listing.location.includes("Portland"))
    bits.push("location / remote fit");
  if (!bits.length) bits.push("profile signals that overlap with this listing");
  return `You match based on ${bits.join(", ")}.`;
}

export interface MatchReasonRow {
  label: string;
  detail: string;
  tone: "good" | "neutral" | "gap";
}

export function matchReasonRows(listing: Listing): MatchReasonRow[] {
  const rows: MatchReasonRow[] = [];
  const skillOverlap = listing.skills.filter((s) => MOCK_STUDENT.skills.includes(s));
  rows.push({
    label: "Skills alignment",
    detail: skillOverlap.length
      ? `Overlaps: ${skillOverlap.join(", ")}.`
      : "Limited direct overlap — you can still highlight related coursework or projects.",
    tone: skillOverlap.length ? "good" : "neutral",
  });

  const industryFit = MOCK_STUDENT.preferredIndustries.includes(listing.industry);
  rows.push({
    label: "Industry fit",
    detail: industryFit
      ? `${listing.industry} is on your preferred industries list.`
      : `${listing.industry} is not on your preferred list — worth exploring if the mission resonates.`,
    tone: industryFit ? "good" : "neutral",
  });

  const loc =
    listing.remote === "remote" ||
    listing.location.toLowerCase().includes(MOCK_STUDENT.location.split(",")[0]!.toLowerCase());
  rows.push({
    label: "Location / schedule",
    detail: loc
      ? `${listing.remote === "remote" ? "Remote-friendly" : "Local"} options line up with your availability notes.`
      : "Commute or format may be a stretch — double-check transportation and timing.",
    tone: loc ? "good" : "gap",
  });

  const missing = listing.requiredSkills.filter((s) => !MOCK_STUDENT.skills.includes(s));
  rows.push({
    label: "Missing or partial qualifications",
    detail: missing.length ? `Consider addressing: ${missing.join(", ")}.` : "No hard gaps on required skills.",
    tone: missing.length ? "gap" : "good",
  });

  return rows;
}
