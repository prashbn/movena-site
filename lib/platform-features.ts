export type FeatureQuestion = { question: string; answer: string };

export const crmQuestions: readonly FeatureQuestion[] = [
  {
    question: "Where can enquiries come from?",
    answer: "Your website form, Facebook and Instagram lead ads, and Google lead forms. With the lead workflow, people can also message you by SMS, WhatsApp, Instagram or Facebook Messenger. Enquiries arrive in Movena for your team to follow up.",
  },
  {
    question: "Does the lead workflow cost extra?",
    answer: "Yes. It’s an optional add-on for each location. Lead capture, reminders and your lead list are included in every plan.",
  },
  {
    question: "What is an agentic workflow for leads?",
    answer: "An agentic workflow follows the steps your gym sets and chooses the next step based on the prospect’s reply. For example, Movena can answer a question, offer a consultation and book it when the prospect confirms. If there’s no approved answer, it hands the conversation to your team.",
  },
  {
    question: "Can Movena reply when the gym is closed?",
    answer: "With the lead workflow, you choose once when Movena can reply to enquiries: any time, or only in the hours you set. The choice covers SMS, WhatsApp, email, Instagram and Messenger.",
  },
  {
    question: "Can someone start a free trial without waiting for us?",
    answer: "Yes, when you allow it. Choose the free trial Movena can start. Movena can then book the person into a session, or send a link to start the trial. They sign in and accept the trial first. Prefer to speak with them? Choose to have your team call instead. Your team issues every other trial.",
  },
  {
    question: "Who approves a follow-up email?",
    answer: "With email review enabled, you or a team member can edit and approve the draft before sending. Optional drafting uses approved gym facts and may include a screened latest email reply. Enquiry form answers are not used for drafting.",
  },
  {
    question: "What happens when a follow-up is overdue?",
    answer: "Each lead has a next step and a due time. Movena reminds the right person and escalates an overdue follow-up to you.",
  },
  {
    question: "Can I see the funnel for each location?",
    answer: "Yes. See contacted, trialled, converted and lost by location. Replies come back into the lead, so your team can pick up the conversation with its context.",
  },
];

export const multiLocationQuestions: readonly FeatureQuestion[] = [
  {
    question: "Can I start with one location?",
    answer: "Yes. Start with one location and add the next to the same Movena account. Keep your data as you grow, choosing the plan that fits your locations and capabilities.",
  },
  {
    question: "Can managers see only their own locations?",
    answer: "Yes. Managers can be scoped to the locations they run. Roles and location access keep managers and staff working with the information they need, while you retain the view across your business.",
  },
  {
    question: "Which numbers can I see by location?",
    answer: "Financials and the lead funnel are available by location. You can also see sessions run, bookings against capacity, attendance and cancellations by location and coach. Reporting capabilities depend on your plan.",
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
