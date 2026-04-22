import type { ParsedRoute, RouteName } from "./types";

function normalizeRouteName(seg: string | undefined): RouteName | null {
  if (!seg) return null;
  const map: Record<string, RouteName> = {
    dashboard: "dashboard",
    profile: "profile",
    browse: "browse",
    opportunity: "opportunity",
    applications: "applications",
    saved: "saved",
    messages: "messages",
    matches: "matches",
    resources: "resources",
    notifications: "notifications",
    settings: "settings",
  };
  return map[seg] ?? null;
}

export function parseHash(): ParsedRoute {
  let raw = window.location.hash.replace(/^#/, "").trim();
  if (!raw || raw === "/") raw = "/dashboard";

  let query = "";
  const qi = raw.indexOf("?");
  if (qi >= 0) {
    const qs = raw.slice(qi + 1);
    raw = raw.slice(0, qi);
    query = new URLSearchParams(qs).get("q")?.trim() ?? "";
  }

  const segs = raw.split("/").filter(Boolean);
  const head = segs[0] ?? "dashboard";

  if (head === "opportunity") {
    return { name: "opportunity", id: segs[1], query };
  }
  if (head === "messages") {
    return { name: "messages", threadId: segs[1], query };
  }
  if (head === "resources" && segs[1]) {
    return { name: "resourceArticle", articleId: segs[1], query };
  }

  const mapped = normalizeRouteName(head);
  if (mapped) {
    return { name: mapped, query };
  }

  return { name: "dashboard", query };
}

export function navRouteName(route: ParsedRoute): RouteName {
  if (route.name === "resourceArticle") return "resources";
  return route.name;
}
