import { listingById, MOCK_LISTINGS } from "../mockData";
import { escapeHtml, matchExplanation } from "../util";
import { isListingSaved } from "../savedStorage";
import type { ParsedRoute } from "../types";

function remoteLabel(remote: "remote" | "hybrid" | "onsite"): string {
  if (remote === "remote") return "Remote";
  if (remote === "hybrid") return "Hybrid";
  return "In-person";
}

export function renderOpportunityDetail(wrap: HTMLElement, route: ParsedRoute): void {
  const id = route.id;
  const listing = id ? listingById(id) : undefined;

  if (!listing) {
    wrap.innerHTML = `
      <div class="sp-page-head">
        <h1 class="sp-page-title">Opportunity not found</h1>
        <p class="sp-page-sub">That listing may have been removed in this prototype dataset.</p>
        <a class="sp-btn sp-btn--primary" href="#/browse">Back to browse</a>
      </div>`;
    return;
  }

  const saved = isListingSaved(listing.id);
  const similar = MOCK_LISTINGS.filter((l) => l.id !== listing.id && l.industry === listing.industry).slice(0, 2);
  const similarHtml =
    similar.length > 0
      ? similar
          .map(
            (l) => `
          <div class="sp-list-row">
            <div>
              <div style="font-weight:650"><a href="#/opportunity/${escapeHtml(l.id)}" style="color:inherit;text-decoration:none">${escapeHtml(l.title)}</a></div>
              <div class="sp-muted">${escapeHtml(l.companyName)} · ${l.matchPct}% match</div>
            </div>
            <a class="sp-btn sp-btn--ghost" href="#/opportunity/${escapeHtml(l.id)}">View</a>
          </div>`,
          )
          .join("")
      : `<p class="sp-muted" style="margin:0.5rem 0 0">No close matches in the prototype set — browse for more options.</p>`;

  const tags = listing.tags.map((t) => `<span class="sp-tag">${escapeHtml(t)}</span>`).join("");
  const resp = listing.responsibilities.map((r) => `<li>${escapeHtml(r)}</li>`).join("");
  const pref = listing.preferredQualifications.map((r) => `<li>${escapeHtml(r)}</li>`).join("");
  const req = listing.requiredSkills.map((r) => `<li>${escapeHtml(r)}</li>`).join("");

  wrap.innerHTML = `
    <div class="sp-page-head">
      <div class="sp-pills" style="margin-bottom:0.65rem">${tags}</div>
      <h1 class="sp-page-title">${escapeHtml(listing.title)}</h1>
      <p class="sp-page-sub"><strong>${escapeHtml(listing.companyName)}</strong> · ${escapeHtml(listing.location)} · ${remoteLabel(listing.remote)} · ${escapeHtml(listing.postedLabel)}</p>
    </div>

    <div class="sp-detail">
      <div style="display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap;align-items:flex-start">
        <div>
          <div class="sp-job-card__score" style="display:inline-flex;flex-direction:column;align-items:flex-start">
            <span class="sp-job-card__score-num">${listing.matchPct}%</span>
            <span class="sp-job-card__score-label">match</span>
          </div>
          <p class="sp-muted" style="margin:0.55rem 0 0;max-width:62ch;line-height:1.55">${escapeHtml(matchExplanation(listing))}</p>
        </div>
        <div class="sp-detail__actions">
          <button type="button" class="sp-icon-text sp-save-btn${saved ? " is-saved" : ""}" data-action="save" data-id="${escapeHtml(listing.id)}" aria-pressed="${saved ? "true" : "false"}">
            <span aria-hidden="true">${saved ? "★" : "☆"}</span> ${saved ? "Saved" : "Save"}
          </button>
          <button type="button" class="sp-btn sp-btn--purple" id="sp-msg-company">Message company</button>
          <button type="button" class="sp-btn sp-btn--primary" id="sp-apply-now">Apply</button>
        </div>
      </div>

      <h2 style="margin:1.25rem 0 0.5rem;font-size:1.05rem">Company summary</h2>
      <p class="sp-card__lede" style="color:var(--sp-text)">${escapeHtml(listing.companySummary)}</p>

      <h2 style="margin:1.15rem 0 0.5rem;font-size:1.05rem">Role description</h2>
      <p class="sp-card__lede" style="color:var(--sp-text)">${escapeHtml(listing.description)}</p>

      <div class="sp-grid sp-grid--2" style="margin-top:1rem;gap:1rem">
        <div>
          <h3 style="margin:0 0 0.45rem;font-size:0.95rem">Responsibilities</h3>
          <ul class="sp-card__lede" style="margin:0;padding-left:1.1rem;color:var(--sp-text)">${resp}</ul>
        </div>
        <div>
          <h3 style="margin:0 0 0.45rem;font-size:0.95rem">Preferred qualifications</h3>
          <ul class="sp-card__lede" style="margin:0;padding-left:1.1rem;color:var(--sp-text)">${pref}</ul>
        </div>
      </div>

      <h3 style="margin:1rem 0 0.45rem;font-size:0.95rem">Required skills</h3>
      <ul class="sp-card__lede" style="margin:0;padding-left:1.1rem;color:var(--sp-text)">${req}</ul>

      <h3 style="margin:1rem 0 0.45rem;font-size:0.95rem">Schedule & expectations</h3>
      <p class="sp-card__lede" style="color:var(--sp-text);margin:0">${escapeHtml(listing.schedule)}</p>

      <h3 style="margin:1rem 0 0.45rem;font-size:0.95rem">Location & eligibility</h3>
      <p class="sp-card__lede" style="color:var(--sp-text);margin:0">${escapeHtml(listing.location)} · ${escapeHtml(listing.gradeEligible)} · ${listing.paid ? "Paid" : "Unpaid"} · Company size: ${escapeHtml(listing.companySize)}</p>
    </div>

    <section style="margin-top:1.25rem">
      <h2 class="sp-page-title" style="font-size:1.15rem">Similar opportunities</h2>
      <div class="sp-card" style="padding:0;margin-top:0.65rem;overflow:hidden;border-radius:var(--sp-radius)">${similarHtml}</div>
    </section>
  `;

  wrap.querySelector("#sp-apply-now")?.addEventListener("click", () => {
    window.alert("Prototype: applications will create a submitted record in a later segment.");
  });
  wrap.querySelector("#sp-msg-company")?.addEventListener("click", () => {
    window.location.hash = "#/messages";
  });
}
