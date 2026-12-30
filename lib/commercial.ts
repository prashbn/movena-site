export const movenaPackages = [
  {
    id: "one",
    name: "Movena One",
    price: "A$141.90 / month incl. GST",
    positioning: "Everything you need to run one great gym.",
    highlights: [
      "1 location",
      "Unlimited members",
      "Unlimited owners, managers, staff & coaches",
      "Membership, billing, timetable & bookings",
      "Member app, programming & messaging",
      "Check-in, waivers & core reporting",
      "Native Retail / Shop",
      "Physical merchandise collected in person",
    ],
  },
  {
    id: "collective",
    name: "Movena Collective",
    price: "A$383.90 / month incl. GST",
    positioning: "Built for growing fitness businesses.",
    highlights: [
      "Everything in Movena One",
      "Up to 3 locations",
      "Unlimited members and team users",
      "Multi-location management",
      "Native Retail / Shop",
      "Physical merchandise collected in person",
    ],
  },
  {
    id: "enterprise",
    name: "Movena Enterprise",
    price: "Custom",
    positioning:
      "For fitness organisations that need advanced analytics, deeper control and organisation-wide operations.",
    highlights: [
      "Everything in Movena Collective",
      "Larger / custom location scale",
      "Unlimited members and team users",
      "Advanced analytics & organisation insights",
      "Enterprise permissions and governance",
      "Tailored onboarding, migration and support",
    ],
  },
] as const;

export const packageComparisonRows = [
  ["Price", "A$141.90/mo incl. GST", "A$383.90/mo incl. GST", "Custom"],
  ["Locations", "1", "Up to 3", "Custom"],
  ["Members", "Unlimited", "Unlimited", "Unlimited"],
  ["Owners, managers, staff & coaches", "Unlimited", "Unlimited", "Unlimited"],
  ["Membership & billing", "Included", "Included", "Included"],
  ["Timetable & bookings", "Included", "Included", "Included"],
  ["Member app", "Included", "Included", "Included"],
  ["Programming", "Included", "Included", "Included"],
  ["Messaging", "Included", "Included", "Included"],
  ["Lead workflow (sales agent)", "Optional add-on", "Optional add-on", "Optional add-on"],
  ["Check-in & waivers", "Included", "Included", "Included"],
  ["Core reporting", "Included", "Included", "Included"],
  ["Native Retail / Shop", "Included", "Included", "Included"],
  ["Multi-location management", "—", "Included", "Included"],
  ["Advanced analytics", "—", "—", "Included"],
  ["Organisation-wide insights", "—", "—", "Included"],
  ["Enterprise integrations", "—", "—", "Tailored"],
  ["Enterprise onboarding/support", "—", "—", "Tailored"],
] as const;

export const optionalAddOns = [
  {
    id: "lead-workflow",
    name: "Lead workflow",
    icon: "enquiry",
    headline: "Reply while you’re coaching.",
    detail:
      "Answers enquiries using information your gym approves, offers consultations and free trials, and follows up afterwards.",
    highlights: [
      "SMS, WhatsApp and email. Instagram and Messenger coming soon",
      "Books into sessions already on your timetable",
      "Hands over to your team when a person is needed",
    ],
    link: { href: "/gym-crm/", label: "See the lead workflow" },
  },
  {
    id: "branded-app",
    name: "Branded member app",
    icon: "member",
    headline: "Your gym. Your own app.",
    detail:
      "Give members an app under your gym’s name. They book, train and follow their progress, just as they do in the Movena app.",
    highlights: [
      "For iPhone and Android",
      "Shows only your gym and its locations",
      "Members keep the same sign-in",
    ],
    link: { href: "/contact/", label: "Talk to us about your app" },
  },
  {
    id: "access-control",
    name: "Access control integration",
    icon: "door",
    headline: "Doors that know who’s paid.",
    detail:
      "Connect Kisi door access to memberships and bookings, so your team doesn’t keep a separate door list.",
    highlights: [
      "Access follows memberships and bookings",
      "Set up for each location",
      "Hardware, installation and Kisi subscriptions are purchased separately",
    ],
    link: { href: "/integrations/kisi/", label: "See Movena + Kisi" },
  },
] as const;

// Prashan, 30 Dec 2026: say clearly that the sales agent is not in a plan.
// Add-on prices stay quoted, not published.
export const leadWorkflowNotIncluded =
  "Every plan includes lead capture, reminders and your lead list. The lead workflow, the sales agent that replies to enquiries for you, isn’t included in a plan. It’s an optional add-on for each location.";

export const platformAdministrationFee =
  "Plus a 0.30% platform administration fee, including GST, on applicable Movena-processed payments.";
