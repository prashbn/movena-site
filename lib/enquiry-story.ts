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
    name: "Priya", source: "WhatsApp", icon: "wa", reply: "WhatsApp", automatic: true,
    question: "What happens on my first visit?",
    answer: "Hi Priya, a coach will show you around and chat about your goals.",
    followUp: "Can I bring a friend on Saturday?",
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

export function consultation(lead: Exclude<Enquiry, { followUp: string }>) {
  const slot = lead.coach + " on " + lead.time.replace(" ", " at ");
  return {
    invitation: "Free 30-minute consultation with " + slot + "? Reply YES to book.",
    confirmation: lead.name + ", you’re booked with " + slot + " · 30 min.",
  };
}
