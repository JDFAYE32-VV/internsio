import type { ParsedRoute } from "../types";
import { renderApplications } from "./applications";
import { renderBrowse } from "./browse";
import { renderDashboard } from "./dashboard";
import { renderMatches } from "./matches";
import { renderMessages } from "./messages";
import { renderNotifications } from "./notifications";
import { renderOpportunityDetail } from "./opportunityDetail";
import { renderProfile } from "./profile";
import { renderResources } from "./resources";
import { renderSaved } from "./saved";
import { renderSettings } from "./settings";

function mainEl(): HTMLElement {
  const el = document.querySelector<HTMLElement>("#sp-main");
  if (!el) throw new Error("#sp-main missing");
  return el;
}

export function renderPage(route: ParsedRoute): void {
  const main = mainEl();
  main.innerHTML = "";
  const wrap = document.createElement("div");
  wrap.className = "sp-page";
  main.appendChild(wrap);

  switch (route.name) {
    case "dashboard":
      renderDashboard(wrap, route);
      break;
    case "profile":
      renderProfile(wrap, route);
      break;
    case "browse":
      renderBrowse(wrap, route);
      break;
    case "opportunity":
      renderOpportunityDetail(wrap, route);
      break;
    case "applications":
      renderApplications(wrap, route);
      break;
    case "saved":
      renderSaved(wrap, route);
      break;
    case "messages":
      renderMessages(wrap, route);
      break;
    case "matches":
      renderMatches(wrap, route);
      break;
    case "resources":
    case "resourceArticle":
      renderResources(wrap, route);
      break;
    case "notifications":
      renderNotifications(wrap, route);
      break;
    case "settings":
      renderSettings(wrap, route);
      break;
    default:
      renderDashboard(wrap, route);
  }
}
