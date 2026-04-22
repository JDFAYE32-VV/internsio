import { MOCK_LISTINGS } from "../mockData";
import { escapeHtml } from "../util";
import { listingCardHtml } from "../listingCard";
import type { Listing, ParsedRoute } from "../types";

function industries(): string[] {
  return [...new Set(MOCK_LISTINGS.map((l) => l.industry))].sort();
}

function applyFilters(listings: Listing[], q: string, f: FilterState): Listing[] {
  const query = q.trim().toLowerCase();
  return listings.filter((l) => {
    if (query) {
      const hay = `${l.title} ${l.companyName} ${l.tags.join(" ")} ${l.skills.join(" ")}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    if (f.remote !== "any" && l.remote !== f.remote) return false;
    if (f.industry !== "any" && l.industry !== f.industry) return false;
    if (f.paid !== "any") {
      const wantPaid = f.paid === "paid";
      if (wantPaid !== l.paid) return false;
    }
    return true;
  });
}

type FilterState = { remote: string; industry: string; paid: string };

export function renderBrowse(wrap: HTMLElement, route: ParsedRoute): void {
  const q = route.query ?? "";

  const industryOpts = industries()
    .map((i) => `<option value="${escapeHtml(i)}">${escapeHtml(i)}</option>`)
    .join("");

  const renderList = (state: FilterState, query: string) => {
    const filtered = applyFilters(MOCK_LISTINGS, query, state);
    const listEl = wrap.querySelector("#sp-browse-list");
    if (!listEl) return;
    listEl.innerHTML = filtered.length
      ? filtered.map((l) => listingCardHtml(l)).join("")
      : `<div class="sp-card"><p class="sp-card__lede">No roles match those filters. Try clearing one filter or broadening your search.</p></div>`;
  };

  wrap.innerHTML = `
    <div class="sp-page-head">
      <h1 class="sp-page-title">Browse opportunities</h1>
      <p class="sp-page-sub">Search and filter internships the same way you would on larger job boards — kept simpler and tuned for first-time applicants.</p>
    </div>
    <div class="sp-split" style="grid-template-columns: 280px 1fr">
      <div class="sp-filters">
        <h3>Filters</h3>
        <div class="sp-field">
          <label for="sp-f-remote">Remote / format</label>
          <select id="sp-f-remote">
            <option value="any">Any</option>
            <option value="remote">Remote</option>
            <option value="hybrid">Hybrid</option>
            <option value="onsite">In-person</option>
          </select>
        </div>
        <div class="sp-field">
          <label for="sp-f-industry">Industry</label>
          <select id="sp-f-industry">
            <option value="any">Any</option>
            ${industryOpts}
          </select>
        </div>
        <div class="sp-field">
          <label for="sp-f-paid">Compensation</label>
          <select id="sp-f-paid">
            <option value="any">Any</option>
            <option value="paid">Paid only</option>
            <option value="unpaid">Unpaid / volunteer</option>
          </select>
        </div>
        <p class="sp-muted" style="margin:0;font-size:0.82rem;line-height:1.45">More filters (skills, schedule, company size) will arrive with the listings data model.</p>
      </div>
      <div>
        <div class="sp-card" style="margin-bottom:1rem;display:flex;gap:0.65rem;align-items:center;flex-wrap:wrap">
          <div class="sp-field" style="margin:0;flex:1;min-width:220px">
            <label class="sp-sr-only" for="sp-browse-q">Search</label>
            <input id="sp-browse-q" type="search" value="${escapeHtml(q)}" placeholder="Search title, company, tags…" />
          </div>
          <button type="button" class="sp-btn sp-btn--primary" id="sp-browse-apply">Apply search</button>
        </div>
        <div class="sp-grid" id="sp-browse-list" style="gap:0.85rem"></div>
      </div>
    </div>
  `;

  const remote = wrap.querySelector<HTMLSelectElement>("#sp-f-remote");
  const industry = wrap.querySelector<HTMLSelectElement>("#sp-f-industry");
  const paid = wrap.querySelector<HTMLSelectElement>("#sp-f-paid");
  const qInput = wrap.querySelector<HTMLInputElement>("#sp-browse-q");

  const readState = (): FilterState => ({
    remote: remote?.value ?? "any",
    industry: industry?.value ?? "any",
    paid: paid?.value ?? "any",
  });

  const readQuery = () => qInput?.value ?? "";

  const sync = () => renderList(readState(), readQuery());

  [remote, industry, paid].forEach((el) => el?.addEventListener("change", sync));
  wrap.querySelector("#sp-browse-apply")?.addEventListener("click", () => {
    const next = readQuery();
    window.location.hash = `#/browse${next ? `?q=${encodeURIComponent(next)}` : ""}`;
    sync();
  });

  sync();
}
