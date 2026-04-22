import { MOCK_NOTIFICATIONS } from "../mockData";
import { escapeHtml, formatDateTime } from "../util";
import type { ParsedRoute } from "../types";

function kindLabel(kind: (typeof MOCK_NOTIFICATIONS)[number]["kind"]): string {
  switch (kind) {
    case "message":
      return "Message";
    case "application":
      return "Application";
    case "match":
      return "Match";
    case "interview":
      return "Interview";
    case "saved":
      return "Saved";
    case "resource":
      return "Resource";
    default:
      return "Update";
  }
}

export function renderNotifications(wrap: HTMLElement, _route: ParsedRoute): void {
  const rows = MOCK_NOTIFICATIONS.map((n) => {
    return `
      <div class="sp-notif${n.unread ? " is-unread" : ""}">
        <div><span class="sp-pill">${escapeHtml(kindLabel(n.kind))}</span></div>
        <div>
          <div style="font-weight:750">${escapeHtml(n.title)}</div>
          <div class="sp-muted" style="margin-top:0.25rem;line-height:1.45">${escapeHtml(n.detail)}</div>
        </div>
        <div class="sp-muted" style="font-size:0.82rem;white-space:nowrap">${escapeHtml(formatDateTime(n.at))}</div>
      </div>`;
  }).join("");

  wrap.innerHTML = `
    <div class="sp-page-head">
      <h1 class="sp-page-title">Notifications</h1>
      <p class="sp-page-sub">Application updates, messages, and match alerts in one simple list — read/unread states are local UI for this prototype.</p>
    </div>
    <div class="sp-card" style="padding:0;overflow:hidden;border-radius:var(--sp-radius)">${rows}</div>
  `;
}
