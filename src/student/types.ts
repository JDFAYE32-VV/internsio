export type ApplicationStatus =
  | "Draft"
  | "Submitted"
  | "Under Review"
  | "Viewed"
  | "Interview Requested"
  | "Accepted"
  | "Rejected"
  | "Closed";

export type RemoteType = "remote" | "hybrid" | "onsite";

export interface Listing {
  id: string;
  title: string;
  companyName: string;
  companySummary: string;
  location: string;
  remote: RemoteType;
  industry: string;
  skills: string[];
  tags: string[];
  matchPct: number;
  description: string;
  responsibilities: string[];
  preferredQualifications: string[];
  requiredSkills: string[];
  schedule: string;
  postedLabel: string;
  gradeEligible: string;
  paid: boolean;
  companySize: string;
}

export interface ApplicationRow {
  id: string;
  listingId: string;
  status: ApplicationStatus;
  appliedAt: string;
  interviewNote?: string;
}

export interface MessageThread {
  id: string;
  companyName: string;
  contactName: string;
  listingTitle: string;
  unread: boolean;
  updatedAt: string;
  messages: ChatMessage[];
}

export interface ChatMessage {
  id: string;
  from: "student" | "company";
  body: string;
  at: string;
}

export interface ResourceArticle {
  id: string;
  title: string;
  category: string;
  excerpt: string;
  readMinutes: number;
  beginner?: boolean;
}

export interface NotificationItem {
  id: string;
  kind: "match" | "application" | "message" | "saved" | "interview" | "resource";
  title: string;
  detail: string;
  at: string;
  unread: boolean;
}

export type RouteName =
  | "dashboard"
  | "profile"
  | "browse"
  | "opportunity"
  | "applications"
  | "saved"
  | "messages"
  | "matches"
  | "resources"
  | "resourceArticle"
  | "notifications"
  | "settings";

export interface ParsedRoute {
  name: RouteName;
  id?: string;
  threadId?: string;
  articleId?: string;
  query?: string;
}
