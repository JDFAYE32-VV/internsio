import { MOCK_LISTINGS } from "../mockData";
import { isListingSaved } from "../savedStorage";
import { escapeHtml, matchExplanation, matchReasonRows } from "../util";
import type { ParsedRoute } from "../types";

export function renderMatches(wrap: HTMLElement, _route: ParsedRoute): void {
  const sorted = [...MOCK_LISTINGS].sort((a, b) => b.matchPct - a.matchPct);

  const blocks = sorted
    .map((l) => {
      const reasons = matchReasonRows(l);
      const reasonHtml = reasons
        .map((r) => {
          const extra = r.tone === "good" ? " sp-reason--good" : r.tone === "gap" ? " sp-reason--gap" : "";
          return `
        <div class="sp-reason${extra}">
          <div class="sp-reason__label">${escapeHtml(r.label)}</div>
          <p class="sp-reason__detail">${escapeHtml(r.detail)}</p>
        </div>`;
        })
        .join("");

      const saved = isListingSaved(l.id);

      return `
      <article class="sp-card">
        <div style="display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap;align-items:flex-start">
          <div>
            <h2 class="sp-card__title" style="font-size:1.05rem"><a href="#/opportunity/${escapeHtml(l.id)}" style="color:inherit;text-decoration:none">${escapeHtml(l.title)}</a></h2>
            <div class="sp-muted">${escapeHtml(l.companyName)} · ${escapeHtml(l.location)}</div>
          </div>
          <div class="sp-job-card__score">
            <span class="sp-job-card__score-num">${l.matchPct}%</span>
            <span class="sp-job-card__score-label">match</span>
          </div>
        </div>
        <p class="sp-muted" style="margin:0.65rem 0 0;line-height:1.55">${escapeHtml(matchExplanation(l))}</p>
        <div class="sp-grid" style="margin-top:0.85rem;gap:0.55rem">${reasonHtml}</div>
        <div style="margin-top:0.85rem;display:flex;gap:0.5rem;flex-wrap:wrap">
          <button type="button" class="sp-icon-text sp-save-btn${saved ? " is-saved" : ""}" data-action="save" data-id="${escapeHtml(l.id)}" aria-pressed="${saved ? "true" : "false"}">
            <span aria-hidden="true">${saved ? "★" : "☆"}</span> ${saved ? "Saved" : "Save"}
          </button>
          <a class="sp-btn sp-btn--primary" href="#/opportunity/${escapeHtml(l.id)}">View & apply</a>
        </div>
      </article>`;
    })
    .join("");

  wrap.innerHTML = `
    <div class="sp-page-head">
      <h1 class="sp-page-title">Matches</h1>
      <p class="sp-page-sub">Match scores are guides, not gates — each card explains why the system suggested the role and what might still be missing.</p>
    </div>
    <div class="sp-grid" style="gap:0.85rem">${blocks}</div>
  `;
}
