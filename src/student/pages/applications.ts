import { applicationListing, MOCK_APPLICATIONS } from "../mockData";
import { escapeHtml, formatShortDate } from "../util";
import type { ParsedRoute } from "../types";

function statusTone(s: string): string {
  if (s === "Interview Requested" || s === "Accepted") return "status-pill--good";
  if (s === "Rejected" || s === "Closed") return "status-pill--bad";
  if (s === "Under Review" || s === "Submitted" || s === "Viewed") return "status-pill--info";
  if (s === "Draft") return "status-pill--warn";
  return "status-pill--info";
}

export function renderApplications(wrap: HTMLElement, _route: ParsedRoute): void {
  const rows = MOCK_APPLICATIONS.map((a) => {
    const l = applicationListing(a);
    const title = l?.title ?? "Listing";
    const company = l?.companyName ?? "";
    return `
      <div class="sp-list-row">
        <div>
          <div style="font-weight:650"><a href="#/opportunity/${escapeHtml(a.listingId)}" style="color:inherit;text-decoration:none">${escapeHtml(title)}</a></div>
          <div class="sp-muted">${escapeHtml(company)} · Applied ${escapeHtml(formatShortDate(a.appliedAt))}</div>
          ${a.interviewNote ? `<div class="sp-muted" style="margin-top:0.35rem">${escapeHtml(a.interviewNote)}</div>` : ""}
          <div style="margin-top:0.55rem;display:flex;gap:0.45rem;flex-wrap:wrap">
            <a class="sp-btn sp-btn--ghost" href="#/messages">Message</a>
            <button type="button" class="sp-btn sp-btn--ghost sp-app-withdraw" data-app="${escapeHtml(a.id)}">Withdraw (later)</button>
          </div>
        </div>
        <span class="status-pill ${statusTone(a.status)}">${escapeHtml(a.status)}</span>
      </div>`;
  }).join("");

  wrap.innerHTML = `
    <div class="sp-page-head">
      <h1 class="sp-page-title">Applications</h1>
      <p class="sp-page-sub">One place to track statuses and follow-ups — similar to “My Jobs” on larger job boards, tuned for students.</p>
    </div>
    <div class="sp-card" style="padding:0;overflow:hidden;border-radius:var(--sp-radius)">
      ${rows}
    </div>
    <p class="sp-muted" style="margin-top:0.85rem">Sorting, filters, and a visual timeline will connect to real application events later.</p>
  `;

  wrap.querySelectorAll(".sp-app-withdraw").forEach((b) =>
    b.addEventListener("click", () => {
      window.alert("Prototype: withdraw will be supported when applications are persisted.");
    }),
  );
}
