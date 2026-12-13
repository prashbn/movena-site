const sam = {
  name: "Sam", reply: "SMS", offer: "SMS", coach: "Coach Alex",
  time: "Thu 4:00 pm", automatic: false,
} as const;

const priya = {
  name: "Priya", reply: "WhatsApp", offer: "Email", coach: "Coach Jordan",
  time: "Sat 9:30 am", automatic: true,
} as const;

// This order is shared by the source buttons and automatic playback.
export const enquiries = [
  {
    ...sam, source: "SMS", icon: "sms",
    question: "How long is a first visit?",
    answer: "Hi Sam, we set aside 30 minutes for your first consultation.",
  },
  {
    ...priya, source: "WhatsApp", icon: "wa",
    question: "Can we chat about my goals?",
    answer: "Yes, Priya. Let’s find a time with a coach.",
  },
  {
    ...sam, source: "Meta", icon: "meta",
    question: "What’s a first visit like?",
    answer: "Hi Sam, we’ll show you around and talk through your goals.",
  },
  {
    ...priya, source: "Google", icon: "google",
    question: "Can I meet a coach first?",
    answer: "Of course, Priya. You can meet a coach before you join.",
  },
  {
    ...sam, source: "Lead form", icon: "form",
    question: "Can I look around before joining?",
    answer: "Yes, Sam. A coach can show you around Northside Strength.",
  },
] as const;

export type Enquiry = (typeof enquiries)[number];

export function consultation(lead: Enquiry) {
  const slot = lead.coach + " on " + lead.time.replace(" ", " at ");
  return {
    invitation: "Free 30-minute consultation with " + slot + "? Reply YES to book.",
    confirmation: lead.name + ", you’re booked with " + slot + " · 30 min.",
  };
}
