import { navRouteName, parseHash } from "./router";
import { renderShell, wireShellChrome } from "./shell";
import { toggleSavedListing } from "./savedStorage";
import { renderPage } from "./pages/index";
import "./student.css";

function setNavActive(active: ReturnType<typeof navRouteName>): void {
  document.querySelectorAll<HTMLAnchorElement>(".sp-nav__link").forEach((a) => {
    const key = a.dataset.spNav;
    const on = key === active;
    a.classList.toggle("is-active", on);
    if (on) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
}

function syncSearchInputFromRoute(): void {
  const input = document.querySelector<HTMLInputElement>("#sp-search-input");
  if (!input) return;
  const route = parseHash();
  if (route.name === "browse") input.value = route.query ?? "";
}

function wireSaveDelegation(root: HTMLElement): void {
  root.addEventListener("click", (e) => {
    const t = e.target as Element | null;
    const btn = t?.closest?.("[data-action='save']");
    if (!(btn instanceof HTMLButtonElement)) return;
    const id = btn.dataset.id;
    if (!id) return;
    e.preventDefault();
    toggleSavedListing(id);
    refresh();
  });
}

function wireGlobalSearch(): void {
  const form = document.querySelector<HTMLFormElement>("#sp-global-search");
  const input = document.querySelector<HTMLInputElement>("#sp-search-input");
  if (!form || !input) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = input.value.trim();
    window.location.hash = `#/browse${q ? `?q=${encodeURIComponent(q)}` : ""}`;
  });
}

let rootEl: HTMLElement | null = null;

function refresh(): void {
  if (!rootEl) return;
  const route = parseHash();
  setNavActive(navRouteName(route));
  syncSearchInputFromRoute();
  renderPage(route);
}

export function mountStudentPortal(root: HTMLElement): void {
  rootEl = root;
  const route = parseHash();
  root.innerHTML = renderShell(navRouteName(route));
  wireShellChrome();
  wireGlobalSearch();
  wireSaveDelegation(root);
  setNavActive(navRouteName(route));
  syncSearchInputFromRoute();
  renderPage(route);

  window.addEventListener("hashchange", () => {
    refresh();
  });
}
