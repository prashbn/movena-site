import { siteConfig } from "./site-config.ts";

export const legacyRoutes = [
  {
    path: "/",
    source: "index.html",
    title: "Gym CRM and management software Australia — Movena",
    description:
      "Australian gym CRM and management software with agentic workflows for leads. Manage memberships, bookings and payments. Ask ChatGPT or Claude about your gym.",
    socialDescription:
      "Run every location from one place. See how Movena’s agentic workflows help gym leads get answers and book a consultation.",
    kind: "marketing",
  },
  {
    path: "/platform/",
    source: "platform/index.html",
    title: "Gym CRM, bookings and memberships — Movena",
    description:
      "Explore agentic workflows for gym leads, from the first reply to a booked consultation. Manage memberships, payments, class timetables and workouts in Movena.",
    socialDescription:
      "From bookings to the gym floor, run your timetable, class timers and member programs in Movena.",
    kind: "marketing",
  },
  {
    path: "/members/",
    source: "members/index.html",
    title: "For members — Movena",
    description:
      "Book your next class, follow your coach’s program and see your progress build. Your gym, training and progress in the Movena member app.",
    socialDescription:
      "Your gym. Your training. Your progress. Book classes and follow your training with Movena.",
    kind: "marketing",
  },
  {
    path: "/help/",
    source: "help/index.html",
    title: "Help & Support — Movena",
    description:
      "Get help with the Movena member app — contact details, account access, bookings, billing, messaging and health data.",
    kind: "document",
  },
  {
    path: "/help/ai-assistants/",
    source: "help/ai-assistants/index.html",
    title: "Connect Movena to ChatGPT and Claude — Movena Help",
    description:
      "Find Movena in Claude’s connector directory or connect ChatGPT. Choose what to share with each assistant, check permissions and disconnect at any time.",
    kind: "document",
  },
  {
    path: "/integrations/kisi/",
    source: "integrations/kisi/index.html",
    title: "Movena + Kisi — access control for 24/7 and unstaffed gyms",
    description:
      "Connect Movena to Kisi for staffed, 24/7 and unstaffed gyms. Eligible, enrolled members receive access as memberships and bookings change, while Kisi keeps managing the doors and hardware.",
    kind: "document",
  },
  {
    path: "/legal/privacy/",
    source: "legal/privacy/index.html",
    title: "Privacy Policy — Movena",
    description:
      "Movena privacy policy — what the member apps and platform collect, how it is used, who it is shared with, and your choices.",
    kind: "document",
  },
  {
    path: "/legal/terms/",
    source: "legal/terms/index.html",
    title: "Terms of Service — Movena",
    description:
      "Movena terms of service — how the member apps and platform may be used, your gym's role, payments, health features and Australian consumer rights.",
    kind: "document",
  },
] as const;

export const commercialRoutes = [
  {
    path: "/gym-crm/",
    title: "Gym CRM Australia | Agentic workflows for leads — Movena",
    description:
      "Movena’s gym CRM uses agentic workflows for lead follow-up. Answer enquiries, book consultations and hand questions to your team when there’s no approved answer.",
    kind: "marketing",
  },
  {
    path: "/multi-location-gym-management/",
    title: "Multi-location gym management software — Movena",
    description:
      "Manage members, billing, classes and your team across locations in one Movena account. Give managers a local view and keep the whole gym business in sight.",
    kind: "marketing",
  },
  {
    path: "/businesses/",
    title: "Gym and studio software — Who Movena is for",
    description:
      "See how gyms, studios and personal trainers use Movena for class bookings, TV workouts, assessments, memberships and optional Kisi access.",
    kind: "marketing",
  },
  {
    path: "/pricing/",
    title: "Gym software pricing with unlimited members — Movena",
    description:
      "Simple location-based Movena pricing with unlimited members and team users on every plan.",
    kind: "marketing",
  },
  {
    path: "/integrations/",
    title: "Integrations — Movena",
    description:
      "Connect Stripe, Xero and Kisi. Find Movena in Claude’s connector directory or connect ChatGPT for read-only answers about bookings, leads and check-ins.",
    kind: "marketing",
  },
  {
    path: "/app/",
    title: "Movena member app — Movena",
    description:
      "Native Movena apps for iPhone and Android. Book classes, follow your program, track progress and shop for merchandise to collect at your gym.",
    kind: "marketing",
  },
  {
    path: "/contact/",
    title: "Talk to Movena — Movena",
    description:
      "Tell Movena about your gym, locations and the platform capabilities you are interested in.",
    kind: "marketing",
  },
  {
    path: "/blog/",
    title: "Movena Blog — Gym operations, training and performance",
    description:
      "Practical, carefully sourced articles about gym operations, payments, retention, training, wellbeing and performance from Movena.",
    kind: "marketing",
  },
  {
    path: "/faq/",
    title: "Frequently asked questions — Movena",
    description:
      "Learn how to import members from a CSV file, take payments, run class workouts and manage access. Find answers about contracts, the member app and your data.",
    kind: "marketing",
  },
] as const;

export const publicRoutes = [...legacyRoutes, ...commercialRoutes] as const;

export type PublicRoute = (typeof publicRoutes)[number];
export type PublicPath = PublicRoute["path"];
export type LegacySource = (typeof legacyRoutes)[number]["source"];

export function withTrailingSlash(path: string): string {
  if (path === "/") return path;
  return `${path.replace(/^\/+|\/+$/g, "")}/`.replace(/^/, "/");
}

export function canonicalUrl(path: string): string {
  return new URL(withTrailingSlash(path), `${siteConfig.origin}/`).toString();
}

export function routeByPath<Path extends PublicPath>(
  path: Path,
): Extract<PublicRoute, { path: Path }> {
  const route = publicRoutes.find((candidate) => candidate.path === path);

  if (!route) {
    throw new Error(`Unknown public route: ${path}`);
  }

  return route as Extract<PublicRoute, { path: Path }>;
}
