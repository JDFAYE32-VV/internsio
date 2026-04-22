import { MOCK_LISTINGS } from "../mockData";
import { listingCardHtml } from "../listingCard";
import { getSavedListingIds } from "../savedStorage";
import type { ParsedRoute } from "../types";

export function renderSaved(wrap: HTMLElement, _route: ParsedRoute): void {
  const ids = getSavedListingIds();
  const saved = MOCK_LISTINGS.filter((l) => ids.has(l.id));

  const cards = saved.length ? saved.map((l) => listingCardHtml(l)).join("") : "";

  wrap.innerHTML = `
    <div class="sp-page-head">
      <h1 class="sp-page-title">Saved opportunities</h1>
      <p class="sp-page-sub">Keep a shortlist while you compare schedules, pay, and commute. Compare is a visual hint for now — side-by-side compare can ship later.</p>
    </div>
    ${
      saved.length
        ? `<div class="sp-grid" style="gap:0.85rem">${cards}</div>
           <div class="sp-card" style="margin-top:1rem">
             <h2 class="sp-card__title">Compare (lightweight)</h2>
             <p class="sp-card__lede">Pick two saved roles and skim pay, schedule, and skills side-by-side before you apply.</p>
             <button type="button" class="sp-btn sp-btn--ghost" id="sp-saved-compare">Open compare sheet</button>
           </div>`
        : `<div class="sp-card">
             <h2 class="sp-card__title">Nothing saved yet</h2>
             <p class="sp-card__lede">Browse roles and tap Save on cards you want to revisit.</p>
             <div style="margin-top:0.75rem;display:flex;gap:0.5rem;flex-wrap:wrap">
               <a class="sp-btn sp-btn--primary" href="#/browse">Browse opportunities</a>
               <a class="sp-btn sp-btn--ghost" href="#/matches">See matches</a>
             </div>
           </div>`
    }
  `;

  wrap.querySelector("#sp-saved-compare")?.addEventListener("click", () => {
    window.alert("Prototype: compare will open a modal with two selected listings.");
  });
}
