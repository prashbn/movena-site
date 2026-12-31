import type { LegacySource } from "./routes.ts";

// Prashan, 31 December 2026: say what Movena does for a gym, not how it works
// inside. This runs last, so it replaces the longer card copy that
// marketing-page-copy.ts produces. The Messaging card is left alone on his word.
type Card = { text: string; points: readonly string[] };

export const platformCards: Readonly<Record<string, Card>> = {
  "Plans and packs": {
    text: "Set up your memberships and class packs, then choose the classes and locations they cover.",
    points: ["Recurring memberships and class packs", "Joining fees, contracts and promotion codes", "Unused sessions that can carry forward"],
  },
  "Taking payment": {
    text: "Offer card, BECS direct debit or PayTo through Stripe. Need to record payments taken outside Movena? Ask us to turn it on for your gym.",
    points: ["Money settles to your own Stripe account", "Update a member’s card from the desk", "See failed payments that need a follow-up"],
  },
  "When something goes wrong": {
    text: "Handle a refund, credit or cancellation with the member’s record in view.",
    points: ["Full or partial refunds", "Make-good credits", "Cancellations, including contracts"],
  },
  "Know what needs you": {
    text: "Past-due members, amounts owed, refunds that didn’t arrive and leads waiting. One list, with a direct path to the person.",
    points: ["Money owed and refunds in one place", "Money received, kept separate from estimates", "Connect Xero directly, or export for QuickBooks and MYOB"],
  },
  "Timetable and bookings": {
    text: "See each session on a day or week calendar. Filter by coach, check drafts and publish a day or a week at a time.",
    points: ["Weekly templates and scheduled publishing", "Waitlists and recurring bookings", "Late cancellation and no-show fees"],
  },
  "Check-in": {
    text: "Give booked members a quick way to check in. Your team can mark attendance when a member needs a hand.",
    points: ["Kiosk check-in on your gym’s tablet", "Late arrivals still count"],
  },
  "Waivers and agreements": {
    text: "Collect a digital waiver and intake questionnaire on a member’s phone or your front-desk kiosk. Keep the signed record with the member.",
    points: ["Your own wording and intake questions", "Membership agreements"],
  },
  "Gym CRM and lead management": {
    text: "Movena’s agentic workflows for gym leads answer enquiries, offer a visit and follow up. Your team steps in when a person is needed. The lead workflow is an optional add-on for each location.",
    points: ["Website forms and lead ads in one list", "Reminders for your team", "See which enquiries become members"],
  },
  "Members and guests": {
    text: "Moving to Movena? Import your member list from a CSV file. The import skips plans and balances.",
    points: ["Welcome emails when you’re ready", "Guest passes for trials and drop-ins", "Pause a membership without losing its history"],
  },
  "Notice the change. Start the conversation.": {
    text: "A quiet fortnight. A hundredth class. A challenge completed. Give your team a reason to check in or celebrate.",
    points: ["Attendance follow-ups and coach reminders", "Milestones, rewards and challenges", "Hangout for your community"],
  },
  "Programs your coaches run": {
    text: "Swap an exercise for one member today without changing the rest of their program.",
    points: ["Workout builder and workouts on TV", "Assessments and re-test dates", "Share programs with your group’s clubs", "Your own branded app, an optional add-on"],
  },
  "Your shop, part of the same gym.": {
    text: "Let members browse and pay in the Movena app, then collect their purchase at the gym. Included on every plan.",
    points: ["Physical merchandise", "Pay in the app or on the web"],
  },
};

const teamParagraphs: readonly (readonly [RegExp, string])[] = [
  [/Choose which coaches and front desk staff can manage memberships and payments[\s\S]*?Movena records each change\./, "Choose who can manage memberships and payments at each location."],
  [/Keep the work in view too\.[\s\S]*?short video guides inside Movena show them how\./, "Assign tasks by location, and see what is open and overdue. When someone needs a hand, short video guides inside Movena show them how."],
];

export function shortenPlatformPage(markup: string, source: LegacySource): string {
  if (source !== "platform/index.html") return markup;
  const found = new Set<string>();
  let result = markup.replace(/(<h3>)([^<]+)(<\/h3>)\s*<p>[\s\S]*?<\/p>\s*<ul>[\s\S]*?<\/ul>/g, (block, open, title, close) => {
    const card = platformCards[title];
    if (!card) return block;
    found.add(title);
    return `${open}${title}${close}\n        <p>${card.text}</p>\n        <ul>\n${card.points.map(point => `          <li>${point}</li>`).join("\n")}\n        </ul>`;
  });
  for (const title of Object.keys(platformCards)) if (!found.has(title)) throw new Error(`Platform card not found: ${title}`);
  for (const [pattern, text] of teamParagraphs) {
    if (!pattern.test(result)) throw new Error(`Platform paragraph not found: ${text}`);
    result = result.replace(pattern, text);
  }
  return result;
}
