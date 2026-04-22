import { MOCK_APPLICATIONS, MOCK_LISTINGS, MOCK_RESOURCES, MOCK_STUDENT, MOCK_THREADS } from "../mockData";
import { escapeHtml, formatShortDate } from "../util";
import { listingCardHtml } from "../listingCard";
import type { ParsedRoute } from "../types";

function statusTone(s: string): string {
  if (s === "Interview Requested" || s === "Accepted") return "status-pill--good";
  if (s === "Rejected" || s === "Closed") return "status-pill--bad";
  if (s === "Under Review" || s === "Submitted" || s === "Viewed") return "status-pill--info";
  return "status-pill--warn";
}

export function renderDashboard(wrap: HTMLElement, _route: ParsedRoute): void {
  const topMatches = [...MOCK_LISTINGS].sort((a, b) => b.matchPct - a.matchPct).slice(0, 2);
  const recentApps = [...MOCK_APPLICATIONS].slice(0, 2);
  const unread = MOCK_THREADS.filter((t) => t.unread).length;
  const featured = MOCK_RESOURCES.filter((r) => r.beginner).slice(0, 2);

  const appsRows = recentApps
    .map((a) => {
      const l = MOCK_LISTINGS.find((x) => x.id === a.listingId);
      const title = l?.title ?? "Listing";
      const company = l?.companyName ?? "";
      return `
        <div class="sp-list-row">
          <div>
            <div style="font-weight:650">${escapeHtml(title)}</div>
            <div class="sp-muted">${escapeHtml(company)} · Applied ${escapeHtml(formatShortDate(a.appliedAt))}</div>
            ${a.interviewNote ? `<div class="sp-muted" style="margin-top:0.35rem">${escapeHtml(a.interviewNote)}</div>` : ""}
          </div>
          <span class="status-pill ${statusTone(a.status)}">${escapeHtml(a.status)}</span>
        </div>`;
    })
    .join("");

  const resCards = featured
    .map(
      (r) => `
      <a class="sp-article-card" href="#/resources/${escapeHtml(r.id)}">
        <div class="sp-card">
          <div class="sp-pill sp-pill--purple" style="margin-bottom:0.5rem">${escapeHtml(r.category)}</div>
          <div class="sp-card__title">${escapeHtml(r.title)}</div>
          <p class="sp-card__lede">${escapeHtml(r.excerpt)}</p>
        </div>
      </a>`,
    )
    .join("");

  wrap.innerHTML = `
    <div class="sp-page-head">
      <h1 class="sp-page-title">Welcome back, ${escapeHtml(MOCK_STUDENT.firstName)}</h1>
      <p class="sp-page-sub">Here is what to do next: keep your profile specific, reply to messages within a day when you can, and save roles you like even if you are not ready to apply yet.</p>
    </div>
    <div class="sp-dashboard-top">
      <div class="sp-grid" style="gap:1rem">
        <div class="sp-grid sp-grid--2">
          <div class="sp-card">
            <div class="sp-section-h">
              <h2 class="sp-card__title">Complete your profile</h2>
              <span class="sp-pill">${MOCK_STUDENT.profileCompletion}%</span>
            </div>
            <p class="sp-card__lede">Complete your interests and skills to improve your internship matches.</p>
            <div class="sp-progress" aria-hidden="true"><span style="width:${MOCK_STUDENT.profileCompletion}%"></span></div>
            <div style="margin-top:0.85rem;display:flex;gap:0.5rem;flex-wrap:wrap">
              <a class="sp-btn sp-btn--primary" href="#/profile">Finish profile</a>
              <a class="sp-btn sp-btn--ghost" href="#/matches">See matches</a>
            </div>
          </div>
          <div class="sp-card">
            <h2 class="sp-card__title">Application snapshot</h2>
            <p class="sp-card__lede">You have <strong>${MOCK_APPLICATIONS.length}</strong> active applications. Most students hear back within 2–3 weeks.</p>
            <div style="margin-top:0.75rem;border:1px solid var(--sp-border);border-radius:12px;overflow:hidden">
              ${appsRows}
            </div>
            <div style="margin-top:0.75rem">
              <a class="sp-btn sp-btn--ghost" href="#/applications">View all applications</a>
            </div>
          </div>
        </div>

        <div class="sp-card">
          <h2 class="sp-card__title">Top matches for you</h2>
          <p class="sp-card__lede">Short list based on your skills, interests, and preferences.</p>
          <div class="sp-grid" style="margin-top:0.85rem;gap:0.75rem">
            ${topMatches.map((l) => `<div class="sp-muted"><a href="#/opportunity/${escapeHtml(l.id)}" style="color:inherit;font-weight:650">${escapeHtml(l.title)}</a> · ${l.matchPct}% match</div>`).join("")}
          </div>
          <div style="margin-top:0.85rem;display:flex;gap:0.5rem;flex-wrap:wrap">
            <a class="sp-btn sp-btn--primary" href="#/matches">Open matches</a>
            <a class="sp-btn sp-btn--ghost" href="#/browse">Browse all</a>
          </div>
        </div>

        <div class="sp-grid sp-grid--2">
          <div class="sp-card">
            <h2 class="sp-card__title">Unread messages</h2>
            <p class="sp-card__lede">${unread ? `You have <strong>${unread}</strong> unread threads.` : "You are all caught up."}</p>
            <div style="margin-top:0.75rem;display:flex;gap:0.5rem;flex-wrap:wrap">
              <a class="sp-btn sp-btn--primary" href="#/messages">Open inbox</a>
            </div>
          </div>
          <div class="sp-card">
            <h2 class="sp-card__title">Saved opportunities</h2>
            <p class="sp-card__lede">Keep a shortlist of roles to compare before you apply.</p>
            <div style="margin-top:0.75rem;display:flex;gap:0.5rem;flex-wrap:wrap">
              <a class="sp-btn sp-btn--ghost" href="#/saved">View saved</a>
            </div>
          </div>
        </div>

        <div class="sp-card">
          <div class="sp-section-h">
            <h2 class="sp-card__title">Recommended resources</h2>
            <a class="sp-btn sp-btn--ghost" href="#/resources">Browse library</a>
          </div>
          <div class="sp-grid sp-grid--2">${resCards}</div>
        </div>
      </div>

      <aside class="sp-grid" style="gap:1rem">
        <div class="sp-card">
          <h2 class="sp-card__title">Quick profile summary</h2>
          <p class="sp-card__lede">${escapeHtml(MOCK_STUDENT.school)} · ${escapeHtml(MOCK_STUDENT.grade)} · ${escapeHtml(MOCK_STUDENT.location)}</p>
          <div class="sp-pills" style="margin-top:0.65rem">
            ${MOCK_STUDENT.interests.slice(0, 4).map((i) => `<span class="sp-tag">${escapeHtml(i)}</span>`).join("")}
          </div>
          <div style="margin-top:0.85rem">
            <a class="sp-btn sp-btn--ghost" href="#/profile">Edit profile</a>
          </div>
        </div>
        <div class="sp-card">
          <h2 class="sp-card__title">Reminders</h2>
          <ul class="sp-card__lede" style="margin:0;padding-left:1.1rem">
            <li>Reply to GreenPath about Saturday availability.</li>
            <li>Add one project or class artifact to your profile.</li>
            <li>Save 2 backup roles in case timelines shift.</li>
          </ul>
        </div>
      </aside>
    </div>

    <div class="sp-grid" style="margin-top:1rem">
      ${topMatches.map((l) => listingCardHtml(l)).join("")}
    </div>
  `;
}
