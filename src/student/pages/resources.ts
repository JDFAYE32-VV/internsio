import { MOCK_RESOURCES } from "../mockData";
import { escapeHtml } from "../util";
import type { ParsedRoute } from "../types";

function articleBody(id: string): { title: string; body: string[] } {
  const bodies: Record<string, string[]> = {
    "res-profile": [
      "Start with the basics: name, school, and how to reach you. Then add two concrete wins from the last year — even small ones count.",
      "Use plain language. “Ran weekly debate drills for middle schoolers” beats “leadership skills” with no story.",
      "Update once a semester. A fresh line about a new project keeps your profile feeling active.",
    ],
    "res-apply": [
      "Read the listing twice. The second pass is where you catch hidden asks like “include your availability.”",
      "Write two tailored sentences: why this mission and why you are a fit. Paste them at the top of your message or cover note.",
      "Follow instructions exactly. If they ask for a PDF, do not send a link unless they allow it.",
    ],
    "res-resume": [
      "Use outcomes: hours volunteered, people supported, or a measurable result from a class project.",
      "Group similar items. A short “Projects” section can hold coding, art, or research work.",
      "Keep it to one page for early roles — recruiters expect short student résumés.",
    ],
    "res-interview": [
      "Do a 2-minute tech check for video: lighting facing you, closed tabs, notifications off.",
      "Prepare two questions you genuinely want answered about the team or schedule.",
      "Practice a 30-second intro: who you are, what you are excited about, one proof point.",
    ],
    "res-messages": [
      "Open with context: “Following up on the STEM lab assistant role.”",
      "Keep it short: greeting, one question or update, thanks.",
      "Send during business hours when possible — it reads as considerate, not sneaky.",
    ],
    "res-etiquette": [
      "Show up on time. For students, “on time” often means 5 minutes early for in-person shifts.",
      "Ask early if you are stuck — waiting until the deadline creates stress for mentors.",
      "Thank people specifically: what they helped you learn, not just “thanks for everything.”",
    ],
  };
  const title = MOCK_RESOURCES.find((r) => r.id === id)?.title ?? "Article";
  return { title, body: bodies[id] ?? ["Content for this article will expand in the content system."] };
}

export function renderResources(wrap: HTMLElement, route: ParsedRoute): void {
  if (route.name === "resourceArticle" && route.articleId) {
    const meta = MOCK_RESOURCES.find((r) => r.id === route.articleId);
    const { title, body } = articleBody(route.articleId);
    wrap.innerHTML = `
      <div class="sp-page-head">
        <a class="sp-muted" href="#/resources" style="text-decoration:none">← Back to resources</a>
        <h1 class="sp-page-title" style="margin-top:0.65rem">${escapeHtml(title)}</h1>
        <p class="sp-page-sub">${meta ? `${escapeHtml(meta.category)} · ${meta.readMinutes} min read` : "Resource"}</p>
      </div>
      <div class="sp-detail">
        ${body.map((p) => `<p class="sp-card__lede" style="color:var(--sp-text);margin:0 0 0.85rem">${escapeHtml(p)}</p>`).join("")}
        <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-top:0.5rem">
          <a class="sp-btn sp-btn--primary" href="#/profile">Update my profile</a>
          <a class="sp-btn sp-btn--ghost" href="#/browse">Browse roles</a>
        </div>
      </div>`;
    return;
  }

  const featured = MOCK_RESOURCES.filter((r) => r.beginner).slice(0, 3);
  const rest = MOCK_RESOURCES.filter((r) => !featured.includes(r));

  const card = (r: (typeof MOCK_RESOURCES)[number]) => `
    <a class="sp-article-card" href="#/resources/${escapeHtml(r.id)}">
      <div class="sp-card">
        <div class="sp-pill sp-pill--purple" style="margin-bottom:0.5rem">${escapeHtml(r.category)}${r.beginner ? " · Beginner" : ""}</div>
        <div class="sp-card__title">${escapeHtml(r.title)}</div>
        <p class="sp-card__lede">${escapeHtml(r.excerpt)}</p>
        <div class="sp-muted" style="margin-top:0.55rem">${r.readMinutes} min read</div>
      </div>
    </a>`;

  wrap.innerHTML = `
    <div class="sp-page-head">
      <h1 class="sp-page-title">Resources</h1>
      <p class="sp-page-sub">Short, supportive guidance — written for first-time applicants, not as homework.</p>
    </div>
    <div class="sp-card" style="margin-bottom:1rem;display:flex;gap:0.65rem;align-items:center;flex-wrap:wrap">
      <label class="sp-sr-only" for="sp-res-search">Search resources</label>
      <input id="sp-res-search" type="search" placeholder="Search topics (prototype filter)…" style="flex:1;min-width:220px;border:1px solid var(--sp-border);border-radius:10px;padding:0.55rem 0.65rem;font:inherit" />
    </div>
    <h2 class="sp-page-title" style="font-size:1.1rem">Featured for new users</h2>
    <div class="sp-grid sp-grid--3" style="margin:0.65rem 0 1.25rem">${featured.map(card).join("")}</div>
    <h2 class="sp-page-title" style="font-size:1.1rem">All articles</h2>
    <div class="sp-grid sp-grid--2" style="margin-top:0.65rem">${rest.map(card).join("")}</div>
  `;

  const input = wrap.querySelector<HTMLInputElement>("#sp-res-search");
  const cards = [...wrap.querySelectorAll<HTMLAnchorElement>(".sp-article-card")];
  input?.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    cards.forEach((a) => {
      const hay = a.textContent?.toLowerCase() ?? "";
      a.style.display = !q || hay.includes(q) ? "" : "none";
    });
  });
}
