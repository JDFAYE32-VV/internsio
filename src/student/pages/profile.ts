import { MOCK_STUDENT } from "../mockData";
import { escapeHtml } from "../util";
import type { ParsedRoute } from "../types";

function pillList(items: string[]): string {
  return items.map((x) => `<span class="sp-tag">${escapeHtml(x)}</span>`).join("");
}

export function renderProfile(wrap: HTMLElement, _route: ParsedRoute): void {
  const initials = `${MOCK_STUDENT.firstName[0] ?? ""}${MOCK_STUDENT.lastName[0] ?? ""}`.toUpperCase();

  wrap.innerHTML = `
    <div class="sp-page-head">
      <h1 class="sp-page-title">My profile</h1>
      <p class="sp-page-sub">A simplified résumé-style profile that helps employers understand you beyond grades — projects, volunteering, and interests count.</p>
    </div>

    <div class="sp-profile-grid">
      <aside class="sp-profile-side">
        <div class="sp-card">
          <div class="sp-avatar--lg" aria-hidden="true">${escapeHtml(initials)}</div>
          <div style="font-weight:800;letter-spacing:-0.02em">${escapeHtml(MOCK_STUDENT.fullName)}</div>
          <div class="sp-muted" style="margin-top:0.25rem">${escapeHtml(MOCK_STUDENT.school)} · ${escapeHtml(MOCK_STUDENT.grade)}</div>
          <div class="sp-progress" style="margin-top:1rem" aria-label="Profile completion ${MOCK_STUDENT.profileCompletion} percent"><span style="width:${MOCK_STUDENT.profileCompletion}%"></span></div>
          <div class="sp-muted" style="margin-top:0.45rem;font-size:0.82rem">${MOCK_STUDENT.profileCompletion}% complete · add work samples to reach 90%+</div>
          <div style="margin-top:0.85rem;display:flex;gap:0.5rem;justify-content:center;flex-wrap:wrap">
            <button type="button" class="sp-btn sp-btn--primary" id="sp-profile-edit">Edit profile</button>
            <button type="button" class="sp-btn sp-btn--ghost" id="sp-profile-preview">Preview</button>
          </div>
          <p class="sp-muted" style="margin:0.85rem 0 0;font-size:0.82rem;line-height:1.45">Tip: specific beats vague. “Led 6 debate practices” beats “communication skills.”</p>
        </div>
      </aside>

      <div class="sp-sections">
        <section class="sp-card">
          <div class="sp-section-h">
            <h2>Basics</h2>
            <span class="sp-pill">Required</span>
          </div>
          <dl class="sp-kv">
            <div><dt>Location</dt><dd>${escapeHtml(MOCK_STUDENT.location)}</dd></div>
            <div><dt>Availability</dt><dd>${escapeHtml(MOCK_STUDENT.availability)}</dd></div>
            <div><dt>Preferred industries</dt><dd>${escapeHtml(MOCK_STUDENT.preferredIndustries.join(", "))}</dd></div>
          </dl>
        </section>

        <section class="sp-card">
          <div class="sp-section-h">
            <h2>Bio</h2>
            <button type="button" class="sp-btn sp-btn--ghost sp-mini-edit">Edit</button>
          </div>
          <p class="sp-card__lede" style="color:var(--sp-text)">${escapeHtml(MOCK_STUDENT.bio)}</p>
        </section>

        <section class="sp-card">
          <div class="sp-section-h">
            <h2>Interests</h2>
            <button type="button" class="sp-btn sp-btn--ghost sp-mini-edit">Edit</button>
          </div>
          <div class="sp-pills">${pillList(MOCK_STUDENT.interests)}</div>
        </section>

        <section class="sp-card">
          <div class="sp-section-h">
            <h2>Skills</h2>
            <button type="button" class="sp-btn sp-btn--ghost sp-mini-edit">Edit</button>
          </div>
          <div class="sp-pills">${pillList(MOCK_STUDENT.skills)}</div>
        </section>

        <div class="sp-grid sp-grid--2">
          <section class="sp-card">
            <div class="sp-section-h">
              <h2>Extracurriculars</h2>
              <button type="button" class="sp-btn sp-btn--ghost sp-mini-edit">Edit</button>
            </div>
            <ul class="sp-card__lede" style="margin:0;padding-left:1.1rem;color:var(--sp-text)">
              ${MOCK_STUDENT.extracurriculars.map((x) => `<li>${escapeHtml(x)}</li>`).join("")}
            </ul>
          </section>
          <section class="sp-card">
            <div class="sp-section-h">
              <h2>Volunteer experience</h2>
              <button type="button" class="sp-btn sp-btn--ghost sp-mini-edit">Edit</button>
            </div>
            <p class="sp-card__lede" style="color:var(--sp-text)">${escapeHtml(MOCK_STUDENT.volunteer)}</p>
          </section>
        </div>

        <section class="sp-card">
          <div class="sp-section-h">
            <h2>Work experience</h2>
            <span class="sp-pill sp-pill--purple">Optional</span>
          </div>
          <p class="sp-card__lede">${MOCK_STUDENT.workExperience ? escapeHtml(MOCK_STUDENT.workExperience) : "No formal jobs yet — that is normal. Add babysitting, yard work, or school jobs if they show reliability."}</p>
        </section>

        <section class="sp-card">
          <div class="sp-section-h">
            <h2>Resume</h2>
            <button type="button" class="sp-btn sp-btn--ghost">Upload</button>
          </div>
          <p class="sp-card__lede">Drag and drop a PDF here (prototype UI — uploads are not stored yet).</p>
          <div style="margin-top:0.75rem;border:1px dashed var(--sp-border);border-radius:12px;padding:1.25rem;text-align:center;color:var(--sp-muted)">
            Drop file or <button type="button" class="sp-btn sp-btn--ghost">choose file</button>
          </div>
        </section>
      </div>
    </div>
  `;

  wrap.querySelector("#sp-profile-edit")?.addEventListener("click", () => {
    window.alert("Prototype: profile editing will connect to saved data in a later segment.");
  });
  wrap.querySelector("#sp-profile-preview")?.addEventListener("click", () => {
    window.alert("Prototype: preview mode would open a read-only public view.");
  });
  wrap.querySelectorAll(".sp-mini-edit").forEach((b) =>
    b.addEventListener("click", () => {
      window.alert("Prototype: section editors will be added with the profile data layer.");
    }),
  );
}
