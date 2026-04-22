import { MOCK_THREADS } from "../mockData";
import { escapeHtml, formatDateTime } from "../util";
import type { ParsedRoute } from "../types";

export function renderMessages(wrap: HTMLElement, route: ParsedRoute): void {
  const activeId = route.threadId ?? MOCK_THREADS[0]?.id;
  const active = MOCK_THREADS.find((t) => t.id === activeId) ?? MOCK_THREADS[0];

  const list = MOCK_THREADS.map((t) => {
    const isActive = active && t.id === active.id;
    return `
      <a class="sp-thread${isActive ? " is-active" : ""}" href="#/messages/${escapeHtml(t.id)}">
        <div class="sp-thread__top">
          <span style="display:flex;gap:0.45rem;align-items:flex-start">
            ${t.unread ? `<span class="sp-dot" aria-hidden="true"></span>` : `<span style="width:8px"></span>`}
            <span>${escapeHtml(t.companyName)}</span>
          </span>
          <span class="sp-muted" style="font-weight:500;font-size:0.78rem">${escapeHtml(formatDateTime(t.updatedAt))}</span>
        </div>
        <div class="sp-muted" style="margin-top:0.25rem;font-size:0.85rem">${escapeHtml(t.contactName)} · ${escapeHtml(t.listingTitle)}</div>
      </a>`;
  }).join("");

  const bubbles =
    active?.messages
      .map((m) => {
        const me = m.from === "student";
        return `
        <div class="sp-bubble ${me ? "sp-bubble--me" : "sp-bubble--them"}">
          <div>${escapeHtml(m.body)}</div>
          <div class="sp-bubble__meta">${me ? "You" : escapeHtml(active.contactName)} · ${escapeHtml(formatDateTime(m.at))}</div>
        </div>`;
      })
      .join("") ?? "";

  wrap.innerHTML = `
    <div class="sp-page-head">
      <h1 class="sp-page-title">Messages</h1>
      <p class="sp-page-sub">Structured conversations tied to a role — attachments and reporting tools can arrive with the messaging backend.</p>
    </div>
    <div class="sp-split">
      <div class="sp-thread-list">${list}</div>
      <div class="sp-chat">
        <div class="sp-chat__head">
          <div style="font-weight:800">${active ? escapeHtml(active.companyName) : "Inbox"}</div>
          ${active ? `<div class="sp-chat__ctx">Re: ${escapeHtml(active.listingTitle)} · ${escapeHtml(active.contactName)}</div>` : ""}
        </div>
        <div class="sp-chat__body">${bubbles}</div>
        <div class="sp-chat__composer">
          <div class="sp-chips" aria-label="Suggested replies">
            <button type="button" class="sp-chip">Thanks — I can confirm.</button>
            <button type="button" class="sp-chip">Could we schedule for next week?</button>
            <button type="button" class="sp-chip">Here is the sample you asked for.</button>
          </div>
          <label class="sp-sr-only" for="sp-chat-input">Message</label>
          <textarea id="sp-chat-input" placeholder="Write a short, specific message…"></textarea>
          <button type="button" class="sp-btn sp-btn--primary" id="sp-chat-send">Send (prototype)</button>
        </div>
      </div>
    </div>
  `;

  wrap.querySelectorAll(".sp-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const ta = wrap.querySelector<HTMLTextAreaElement>("#sp-chat-input");
      if (!ta) return;
      ta.value = `${(chip as HTMLButtonElement).textContent ?? ""} `;
      ta.focus();
    });
  });

  wrap.querySelector("#sp-chat-send")?.addEventListener("click", () => {
    window.alert("Prototype: messages are not persisted yet.");
  });
}
