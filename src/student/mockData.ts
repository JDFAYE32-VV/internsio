import type {
  ApplicationRow,
  Listing,
  MessageThread,
  NotificationItem,
  ResourceArticle,
} from "./types";

export const MOCK_STUDENT = {
  firstName: "Jordan",
  lastName: "Rivera",
  fullName: "Jordan Rivera",
  school: "Lincoln High School",
  grade: "11th grade",
  location: "Portland, OR",
  bio: "Interested in climate tech and community programs. Debate team captain and weekend volunteer at the food bank.",
  interests: ["Environment", "Public speaking", "Design", "STEM outreach"],
  skills: ["Python (beginner)", "Google Workspace", "Canva", "Team leadership", "Research"],
  extracurriculars: ["Debate", "Environmental club", "Robotics (pit crew)"],
  volunteer: "Food bank sorting & delivery (12 months)",
  workExperience: "",
  availability: "10 hrs/week · afternoons & Saturdays",
  preferredIndustries: ["Nonprofit", "Technology", "Education"],
  profileCompletion: 72,
};

export const MOCK_LISTINGS: Listing[] = [
  {
    id: "lst-greenpath",
    title: "Youth Climate Outreach Intern",
    companyName: "GreenPath Collective",
    companySummary:
      "GreenPath partners with schools and cities to run youth-led sustainability projects and local climate education.",
    location: "Portland, OR",
    remote: "hybrid",
    industry: "Nonprofit",
    skills: ["Public speaking", "Research", "Google Workspace"],
    tags: ["Community", "Environment", "Part-time"],
    matchPct: 88,
    description:
      "Support workshop planning, help coordinate student volunteers, and assist with social content that explains climate basics in plain language.",
    responsibilities: [
      "Co-facilitate 1–2 after-school sessions per month",
      "Track attendance and feedback in shared spreadsheets",
      "Draft short summaries for the monthly newsletter",
    ],
    preferredQualifications: [
      "Comfortable speaking in front of small groups",
      "Organized and dependable for recurring weekly tasks",
    ],
    requiredSkills: ["Google Workspace", "Research"],
    schedule: "8–10 hrs/week · Tue/Thu after school + one Saturday morning",
    postedLabel: "Posted 4 days ago",
    gradeEligible: "Grades 10–12",
    paid: true,
    companySize: "11–50 employees",
  },
  {
    id: "lst-northline",
    title: "STEM Lab Assistant (Summer)",
    companyName: "Northline Learning Labs",
    companySummary:
      "Northline runs hands-on STEM camps and in-school labs focused on first-time builders and curious beginners.",
    location: "Beaverton, OR",
    remote: "onsite",
    industry: "Education",
    skills: ["STEM outreach", "Team leadership", "Research"],
    tags: ["STEM", "Summer", "Teaching assistant"],
    matchPct: 81,
    description:
      "Help instructors set up kits, support students during builds, and keep the lab tidy and safe. Great if you like helping peers learn by doing.",
    responsibilities: [
      "Prep materials before each session",
      "Float between tables to answer basic questions",
      "Log minor incidents and supply needs",
    ],
    preferredQualifications: [
      "Prior experience mentoring peers or siblings",
      "Interest in robotics or physical computing (no expertise required)",
    ],
    requiredSkills: ["Team leadership"],
    schedule: "20 hrs/week · June–August (weekday mornings)",
    postedLabel: "Posted 1 week ago",
    gradeEligible: "Grades 9–12",
    paid: true,
    companySize: "51–200 employees",
  },
  {
    id: "lst-civicbyte",
    title: "Junior Content & Research Intern",
    companyName: "CivicByte",
    companySummary:
      "CivicByte builds simple tools that help residents understand local policy and participate in community decisions.",
    location: "Remote (US)",
    remote: "remote",
    industry: "Technology",
    skills: ["Python (beginner)", "Research", "Canva"],
    tags: ["Remote", "Civic tech", "Writing"],
    matchPct: 76,
    description:
      "Turn dense policy updates into short, friendly explainers. You will work with a mentor editor and use a lightweight research checklist.",
    responsibilities: [
      "Summarize public meeting agendas into bullet points",
      "Source images/icons for weekly explainers",
      "Keep a running glossary of local terms",
    ],
    preferredQualifications: [
      "Curious about how local government works",
      "Comfortable asking clarifying questions in writing",
    ],
    requiredSkills: ["Research", "Google Workspace"],
    schedule: "6–8 hrs/week · flexible evenings",
    postedLabel: "Posted 2 days ago",
    gradeEligible: "Grades 11–12",
    paid: true,
    companySize: "2–10 employees",
  },
  {
    id: "lst-riverfront",
    title: "Events & Hospitality Intern",
    companyName: "Riverfront Arts Center",
    companySummary:
      "Riverfront hosts concerts, student showcases, and community art nights in a renovated waterfront venue.",
    location: "Portland, OR",
    remote: "onsite",
    industry: "Arts & culture",
    skills: ["Team leadership", "Google Workspace"],
    tags: ["Events", "Evenings", "Customer-facing"],
    matchPct: 64,
    description:
      "Greet guests, support ticketing checkpoints, and help artists with green room basics. Shifts are mostly evenings and weekends.",
    responsibilities: [
      "Check tickets and wristbands at entry",
      "Run basic errands for stage managers",
      "Help reset lobby signage between shows",
    ],
    preferredQualifications: ["Friendly under light time pressure", "Able to stand for multi-hour shifts"],
    requiredSkills: ["Team leadership"],
    schedule: "6–12 hrs/week · mostly Fri/Sat evenings",
    postedLabel: "Posted 3 weeks ago",
    gradeEligible: "Grades 10–12",
    paid: false,
    companySize: "11–50 employees",
  },
  {
    id: "lst-maplecode",
    title: "Intro Web Workshop Intern",
    companyName: "Maplecode Studio",
    companySummary:
      "Maplecode teaches introductory web skills to students through weekend workshops and school partnerships.",
    location: "Hybrid · Vancouver, WA",
    remote: "hybrid",
    industry: "Technology",
    skills: ["Python (beginner)", "STEM outreach", "Canva"],
    tags: ["Mentorship", "Workshops", "Beginner-friendly"],
    matchPct: 79,
    description:
      "Assist the lead instructor during live workshops, help students debug simple HTML/CSS issues, and keep project templates up to date.",
    responsibilities: [
      "Monitor the classroom chat during virtual sessions",
      "Pair with students who raise their hand twice",
      "Update the “common mistakes” doc after each workshop",
    ],
    preferredQualifications: ["Completed an intro HTML/CSS module (school or self-taught is fine)"],
    requiredSkills: ["STEM outreach"],
    schedule: "5–8 hrs/week · Sat mornings + 1 weekday check-in",
    postedLabel: "Posted 5 days ago",
    gradeEligible: "Grades 9–12",
    paid: true,
    companySize: "2–10 employees",
  },
  {
    id: "lst-harborhealth",
    title: "Community Health Navigator (Volunteer)",
    companyName: "Harbor Community Health",
    companySummary:
      "Harbor provides sliding-scale clinics and school-based health education in Multnomah County.",
    location: "Portland, OR",
    remote: "onsite",
    industry: "Healthcare",
    skills: ["Research", "Google Workspace"],
    tags: ["Volunteer", "Community health", "Bilingual+"],
    matchPct: 58,
    description:
      "Help families find appointment resources and complete intake forms. Spanish or Vietnamese language skills are a plus but not required.",
    responsibilities: [
      "Guide visitors through paper and tablet forms",
      "Stock brochures and multilingual flyers",
      "Escort patients to the correct waiting area",
    ],
    preferredQualifications: ["Comfortable interacting with adults under supervision"],
    requiredSkills: ["Google Workspace"],
    schedule: "4–6 hrs/week · weekday afternoons",
    postedLabel: "Posted 12 days ago",
    gradeEligible: "Grades 11–12",
    paid: false,
    companySize: "201–500 employees",
  },
];

export const MOCK_APPLICATIONS: ApplicationRow[] = [
  {
    id: "app-1",
    listingId: "lst-greenpath",
    status: "Under Review",
    appliedAt: "2026-04-10",
    interviewNote: "Recruiter viewed your profile yesterday.",
  },
  {
    id: "app-2",
    listingId: "lst-civicbyte",
    status: "Submitted",
    appliedAt: "2026-04-16",
  },
  {
    id: "app-3",
    listingId: "lst-northline",
    status: "Interview Requested",
    appliedAt: "2026-04-02",
    interviewNote: "Pick a 20-minute phone slot by Friday.",
  },
];

export const MOCK_THREADS: MessageThread[] = [
  {
    id: "th-greenpath",
    companyName: "GreenPath Collective",
    contactName: "Maya Chen",
    listingTitle: "Youth Climate Outreach Intern",
    unread: true,
    updatedAt: "2026-04-21T15:10:00",
    messages: [
      {
        id: "m1",
        from: "company",
        body: "Hi Jordan — thanks for applying! Can you confirm you can attend Saturday morning sessions twice a month?",
        at: "2026-04-21T15:10:00",
      },
    ],
  },
  {
    id: "th-northline",
    companyName: "Northline Learning Labs",
    contactName: "Sam Okonkwo",
    listingTitle: "STEM Lab Assistant (Summer)",
    unread: false,
    updatedAt: "2026-04-18T09:40:00",
    messages: [
      {
        id: "m2",
        from: "company",
        body: "Great news — we’d like to schedule a short phone screen. What afternoons work best next week?",
        at: "2026-04-18T09:40:00",
      },
      {
        id: "m3",
        from: "student",
        body: "Thanks! Tuesday or Wednesday after 3:30 works for me.",
        at: "2026-04-18T10:05:00",
      },
    ],
  },
  {
    id: "th-civicbyte",
    companyName: "CivicByte",
    contactName: "Avery Patel",
    listingTitle: "Junior Content & Research Intern",
    unread: false,
    updatedAt: "2026-04-14T11:22:00",
    messages: [
      {
        id: "m4",
        from: "company",
        body: "Quick question: do you have a writing sample (even a school essay) you can share?",
        at: "2026-04-14T11:22:00",
      },
    ],
  },
];

export const MOCK_RESOURCES: ResourceArticle[] = [
  {
    id: "res-profile",
    title: "How to build a strong student profile",
    category: "Getting started",
    excerpt: "What to include when you do not have formal work experience yet — and why specifics beat buzzwords.",
    readMinutes: 6,
    beginner: true,
  },
  {
    id: "res-apply",
    title: "How to apply for your first internship",
    category: "Applications",
    excerpt: "A simple checklist: read the listing twice, tailor two sentences, and follow instructions exactly.",
    readMinutes: 8,
    beginner: true,
  },
  {
    id: "res-resume",
    title: "Resume tips for high schoolers",
    category: "Resumes",
    excerpt: "Projects, volunteering, and coursework can all count if you frame outcomes clearly.",
    readMinutes: 7,
    beginner: true,
  },
  {
    id: "res-interview",
    title: "Interview tips (phone and video)",
    category: "Interviews",
    excerpt: "Test your audio, prepare two questions to ask them, and practice the “tell me about yourself” 30-second version.",
    readMinutes: 9,
  },
  {
    id: "res-messages",
    title: "Professional messaging that still sounds like you",
    category: "Communication",
    excerpt: "Short, polite, specific messages get faster replies — templates you can adapt without sounding robotic.",
    readMinutes: 5,
    beginner: true,
  },
  {
    id: "res-etiquette",
    title: "Workplace etiquette basics",
    category: "On the job",
    excerpt: "Punctuality, asking for help early, and how to take feedback when you are brand new.",
    readMinutes: 6,
    beginner: true,
  },
];

export const MOCK_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "n1",
    kind: "message",
    title: "New message from GreenPath Collective",
    detail: "Maya Chen asked about Saturday availability.",
    at: "2026-04-21T15:12:00",
    unread: true,
  },
  {
    id: "n2",
    kind: "application",
    title: "Application viewed",
    detail: "CivicByte opened your application for Junior Content & Research Intern.",
    at: "2026-04-20T09:03:00",
    unread: true,
  },
  {
    id: "n3",
    kind: "match",
    title: "New strong match",
    detail: "Maplecode Studio — Intro Web Workshop Intern is an 79% fit based on your skills.",
    at: "2026-04-19T18:40:00",
    unread: false,
  },
  {
    id: "n4",
    kind: "interview",
    title: "Interview requested",
    detail: "Northline Learning Labs invited you to schedule a phone screen.",
    at: "2026-04-18T09:41:00",
    unread: false,
  },
  {
    id: "n5",
    kind: "resource",
    title: "Recommended read",
    detail: "How to apply for your first internship — a beginner-friendly checklist.",
    at: "2026-04-17T12:00:00",
    unread: false,
  },
];

export function listingById(id: string): Listing | undefined {
  return MOCK_LISTINGS.find((l) => l.id === id);
}

export function applicationListing(app: ApplicationRow): Listing | undefined {
  return listingById(app.listingId);
}
