import { MOCK_STUDENT } from "../mockData";
import { escapeHtml } from "../util";
import type { ParsedRoute } from "../types";

export function renderSettings(wrap: HTMLElement, _route: ParsedRoute): void {
  wrap.innerHTML = `
    <div class="sp-page-head">
      <h1 class="sp-page-title">Settings</h1>
      <p class="sp-page-sub">Account and privacy controls will connect to authentication later — this page shows the intended structure.</p>
    </div>
    <div class="sp-sections">
      <section class="sp-card">
        <h2 class="sp-card__title">Account</h2>
        <p class="sp-card__lede">Signed in as <strong>${escapeHtml(MOCK_STUDENT.fullName)}</strong> (student).</p>
        <div style="margin-top:0.75rem;display:flex;gap:0.5rem;flex-wrap:wrap">
          <button type="button" class="sp-btn sp-btn--ghost" id="sp-set-pass">Change password</button>
          <button type="button" class="sp-btn sp-btn--ghost" id="sp-set-email">Update email</button>
        </div>
      </section>
      <section class="sp-card">
        <h2 class="sp-card__title">Notifications</h2>
        <p class="sp-card__lede">Choose which emails and in-app alerts you want.</p>
        <ul class="sp-card__lede" style="margin:0.5rem 0 0;padding-left:1.1rem">
          <li>Application updates (on)</li>
          <li>New messages (on)</li>
          <li>Match recommendations (on)</li>
          <li>Saved job reminders (off)</li>
        </ul>
      </section>
      <section class="sp-card">
        <h2 class="sp-card__title">Privacy</h2>
        <p class="sp-card__lede">Control what companies can see before you apply.</p>
        <button type="button" class="sp-btn sp-btn--ghost" id="sp-set-privacy">Open privacy preferences</button>
      </section>
    </div>
  `;

  wrap.querySelector("#sp-set-pass")?.addEventListener("click", () => {
    window.alert("Prototype: auth settings ship with the accounts segment.");
  });
  wrap.querySelector("#sp-set-email")?.addEventListener("click", () => {
    window.alert("Prototype: auth settings ship with the accounts segment.");
  });
  wrap.querySelector("#sp-set-privacy")?.addEventListener("click", () => {
    window.alert("Prototype: granular privacy toggles will map to profile visibility rules.");
  });
}
