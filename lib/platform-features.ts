export type FeatureQuestion = { question: string; answer: string };

export const crmQuestions: readonly FeatureQuestion[] = [
  {
    question: "Where can enquiries come from?",
    answer: "Your website form, Facebook and Instagram lead ads, and Google lead forms. With the lead workflow, people can also message you by SMS or WhatsApp. Instagram and Facebook Messenger are coming soon.",
  },
  {
    question: "Does the lead workflow cost extra?",
    answer: "Yes. It’s an optional add-on for each location. Lead capture, reminders and your lead list are included in every plan.",
  },
  {
    question: "Can Movena reply when the gym is closed?",
    answer: "Yes, with the lead workflow. You choose when Movena can reply: any time, or only in the hours you set.",
  },
  {
    question: "Can I approve what goes out?",
    answer: "Yes. You choose what goes out automatically and what your team checks first.",
  },
];

export const multiLocationQuestions: readonly FeatureQuestion[] = [
  {
    question: "Can I start with one location?",
    answer: "Yes. Start with one location and add the next to the same Movena account. Keep your data as you grow, choosing the plan that fits your locations.",
  },
  {
    question: "Can managers see only their own locations?",
    answer: "Yes. Managers can be scoped to the locations they run. Roles and location access keep managers and staff working with the information they need, while you retain the view across your business.",
  },
  {
    question: "Which numbers can I see by location?",
    answer: "Financials and the lead funnel are available by location. You can also see sessions run, bookings against capacity, attendance and cancellations by location and coach.",
  },
  {
    question: "Can each location set its own cancellation fees?",
    answer: "Yes. Owners set a late cancellation fee and a no-show fee for each location, and choose whether Movena charges it automatically or your team reviews it first.",
  },
  {
    question: "Can head office share programs with our other clubs?",
    answer: "Yes. When your clubs run as separate gyms in one group, head office can share its published programs, workouts and assessments with the others. Each club gets its own copy as a draft and publishes the ones it wants.",
  },
  {
    question: "Can each location use Kisi door access?",
    answer: "Kisi door access is an optional add-on. Each site needs Kisi hardware. Access follows memberships, bookings and overdue status, with the payment grace period you set. Hardware and Kisi subscriptions are purchased separately.",
  },
];
