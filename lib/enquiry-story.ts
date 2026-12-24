const sam = {
  name: "Sam", reply: "SMS", offer: "SMS", coach: "Coach Alex",
  time: "Thu 4:00 pm", automatic: false,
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
    handover: { reason: "No approved answer", node: "No match", checking: "Checking the next question" },
  },
  // On Instagram and Messenger, booking requests go to the gym's team.
  {
    name: "Sam", source: "Instagram", icon: "instagram", reply: "Instagram", automatic: true,
    question: "Are beginners welcome?",
    answer: "Hi Sam, yes. Our coached classes are suitable for beginners.",
    followUp: "Can you book me in for Thursday?",
    handover: { reason: "Booking request", node: "Booking request", checking: "Checking the next message" },
  },
  {
    name: "Priya", source: "Messenger", icon: "messenger", reply: "Messenger", automatic: true,
    question: "What time do you open on Saturday?",
    answer: "Hi Priya, we’re open from 7 am to 2 pm on Saturday.",
    followUp: "Can I come in for a look around?",
    handover: { reason: "Visit request", node: "Visit request", checking: "Checking the next message" },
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
