import type { Listing } from "./types";
import { escapeHtml } from "./util";
import { isListingSaved } from "./savedStorage";

function remoteLabel(r: Listing["remote"]): string {
  if (r === "remote") return "Remote";
  if (r === "hybrid") return "Hybrid";
  return "In-person";
}

export function listingCardHtml(listing: Listing, opts?: { snippetMax?: number }): string {
  const saved = isListingSaved(listing.id);
  const max = opts?.snippetMax ?? 140;
  const snippet =
    listing.description.length > max ? `${listing.description.slice(0, max).trim()}…` : listing.description;

  const tags = listing.tags.map((t) => `<span class="sp-tag">${escapeHtml(t)}</span>`).join("");

  return `
    <article class="sp-job-card" data-listing-id="${escapeHtml(listing.id)}">
      <div class="sp-job-card__top">
        <div>
          <h3 class="sp-job-card__title"><a href="#/opportunity/${escapeHtml(listing.id)}">${escapeHtml(listing.title)}</a></h3>
          <div class="sp-job-card__meta">${escapeHtml(listing.companyName)} · ${escapeHtml(listing.location)} · ${remoteLabel(listing.remote)}</div>
        </div>
        <div class="sp-job-card__score" title="Match score">
          <span class="sp-job-card__score-num">${listing.matchPct}%</span>
          <span class="sp-job-card__score-label">match</span>
        </div>
      </div>
      <p class="sp-job-card__snippet">${escapeHtml(snippet)}</p>
      <div class="sp-job-card__tags">${tags}</div>
      <div class="sp-job-card__foot">
        <span class="sp-muted">${escapeHtml(listing.postedLabel)}</span>
        <div class="sp-job-card__actions">
          <button type="button" class="sp-icon-text sp-save-btn${saved ? " is-saved" : ""}" data-action="save" data-id="${escapeHtml(listing.id)}" aria-pressed="${saved ? "true" : "false"}">
            <span aria-hidden="true">${saved ? "★" : "☆"}</span> ${saved ? "Saved" : "Save"}
          </button>
          <a class="sp-btn sp-btn--ghost" href="#/opportunity/${escapeHtml(listing.id)}">View</a>
          <a class="sp-btn sp-btn--primary" href="#/opportunity/${escapeHtml(listing.id)}">Easy apply</a>
        </div>
      </div>
    </article>
  `;
}
