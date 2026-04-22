import { escapeHtml } from "./util";
import { MOCK_STUDENT } from "./mockData";
import type { RouteName } from "./types";

const NAV: { route: RouteName; href: string; label: string }[] = [
  { route: "dashboard", href: "#/dashboard", label: "Dashboard" },
  { route: "profile", href: "#/profile", label: "My Profile" },
  { route: "browse", href: "#/browse", label: "Browse Opportunities" },
  { route: "matches", href: "#/matches", label: "Matches" },
  { route: "applications", href: "#/applications", label: "Applications" },
  { route: "saved", href: "#/saved", label: "Saved" },
  { route: "messages", href: "#/messages", label: "Messages" },
  { route: "resources", href: "#/resources", label: "Resources" },
  { route: "notifications", href: "#/notifications", label: "Notifications" },
  { route: "settings", href: "#/settings", label: "Settings" },
];

function iconBell(): string {
  return `<svg class="sp-icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 22a2 2 0 0 0 2-2h-4a2 2 0 0 0 2 2Zm6-6V11a6 6 0 1 0-12 0v5l-2 2v1h16v-1l-2-2Z"/></svg>`;
}

function iconChat(): string {
  return `<svg class="sp-icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 4h16v12H7l-3 3V4Zm2 2v9.17L6.17 14H18V6H6Z"/></svg>`;
}

function iconSearch(): string {
  return `<svg class="sp-icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5Zm-6 0C8.01 14 6 11.99 6 9.5S8.01 5 10.5 5 15 7.01 15 9.5 12.99 14 10.5 14Z"/></svg>`;
}

function iconChevron(): string {
  return `<svg class="sp-icon sp-icon--sm" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 10l5 5 5-5H7Z"/></svg>`;
}

export function renderShell(active: RouteName): string {
  const initials = `${MOCK_STUDENT.firstName[0] ?? ""}${MOCK_STUDENT.lastName[0] ?? ""}`.toUpperCase();

  const navHtml = NAV.map((item) => {
    const isActive = item.route === active;
    return `<a class="sp-nav__link${isActive ? " is-active" : ""}" href="${item.href}" data-sp-nav="${item.route}"${isActive ? ' aria-current="page"' : ""}>${escapeHtml(item.label)}</a>`;
  }).join("");

  return `
    <div class="sp-root">
      <aside class="sp-sidebar" aria-label="Primary">
        <div class="sp-brand">
          <div class="sp-brand__mark" aria-hidden="true">In</div>
          <div class="sp-brand__text">
            <div class="sp-brand__name">Internsio</div>
            <div class="sp-brand__sub">Student portal</div>
          </div>
        </div>
        <nav class="sp-nav">${navHtml}</nav>
      </aside>
      <div class="sp-body">
        <header class="sp-header">
          <form class="sp-search" id="sp-global-search" role="search">
            <label class="sp-sr-only" for="sp-search-input">Search internships</label>
            ${iconSearch()}
            <input id="sp-search-input" name="q" type="search" autocomplete="off" placeholder="Search roles, companies, or skills" />
          </form>
          <div class="sp-header__actions">
            <a class="sp-icon-btn" href="#/notifications" aria-label="Notifications">${iconBell()}</a>
            <a class="sp-icon-btn" href="#/messages" aria-label="Messages">${iconChat()}</a>
            <button type="button" class="sp-profile-btn" id="sp-profile-menu-btn" aria-expanded="false" aria-haspopup="menu">
              <span class="sp-avatar" aria-hidden="true">${escapeHtml(initials)}</span>
              <span class="sp-profile-btn__text">
                <span class="sp-profile-btn__name">${escapeHtml(MOCK_STUDENT.firstName)}</span>
                ${iconChevron()}
              </span>
            </button>
            <div class="sp-profile-menu" id="sp-profile-menu" hidden>
              <a href="#/profile">My profile</a>
              <a href="#/settings">Settings</a>
              <a href="#/dashboard">Dashboard</a>
            </div>
          </div>
        </header>
        <main class="sp-main" id="sp-main"></main>
      </div>
    </div>
  `;
}

export function wireShellChrome(): void {
  const btn = document.querySelector<HTMLButtonElement>("#sp-profile-menu-btn");
  const menu = document.querySelector<HTMLDivElement>("#sp-profile-menu");
  if (!btn || !menu) return;

  const close = () => {
    menu.hidden = true;
    btn.setAttribute("aria-expanded", "false");
  };

  btn.addEventListener("click", () => {
    const open = menu.hidden;
    menu.hidden = !open;
    btn.setAttribute("aria-expanded", open ? "true" : "false");
  });

  document.addEventListener("click", (e) => {
    if (!menu.hidden && e.target instanceof Node && !menu.contains(e.target) && !btn.contains(e.target)) {
      close();
    }
  });

  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", close));
}
