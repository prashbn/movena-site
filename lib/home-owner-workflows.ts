// Prash's 18 October 2026 positioning brief. Same four tabs and three-step
// workflow layout; new owner wording only. These remain illustrative workflows.
export const ownerHomeWorkflows = [
  {
    id: "day", label: "The day", title: "From the timetable to the gym floor.",
    description: "See the day or week by coach and location. Filter for drafts, publish the sessions that are ready and see how many places are left.",
    features: [
      ["Member out of credits?", "When you add a member to a session, choose an eligible make-good credit or pack right there."],
      ["Sign-up without the paperwork", "Digital waivers and intake questions, signed on a phone or your front-desk kiosk. Stored against the member."],
    ],
    example: "The 6 am class",
    steps: [
      { title: "Choose the workout", detail: "Preview the exercises and add the workout to the class.", mode: "Your coaches" },
      { title: "Start the timer", detail: "Show the workout on a paired TV and run the intervals from the session.", mode: "Your coaches" },
      { title: "Check attendance", detail: "Compare bookings, attendance and cancellations by coach and location.", mode: "You" },
    ],
    note: "Your managers see their own locations. You keep the view across them all.",
  },
  {
    id: "money", label: "The money", title: "Know what needs you.",
    description: "An overdue payment. A refund that didn’t arrive. A lead waiting for a reply. See what needs your attention, then go straight to the person.",
    features: [
      ["See what is owed", "Overdue memberships, unpaid cancellation and no-show fees, and refunds you owe members. See them together in Billing, then go straight to the member."],
      ["Keep accounting connected", "Connect directly to Xero for your accounting."],
    ],
    example: "From the issue to the person",
    steps: [
      { title: "Find what needs attention", detail: "Past-due payment, failed refund or waiting lead.", mode: "Your view" },
      { title: "Open the member or lead", detail: "Go straight to the person and their record.", mode: "You" },
      { title: "Choose the next step", detail: "Follow up with the person, with their record in view.", mode: "Your team" },
    ],
    note: "See financials for one location or the whole business.",
  },
  {
    id: "member", label: "Enquiries", title: "Turn enquiries into members.",
    description: "The enquiry comes in. The next step is clear. Give every lead a person to follow up and a time to do it.",
    features: [
      ["Bring your enquiries together", "Website forms, Facebook and Instagram lead ads, and Google lead forms arrive in one place."],
      ["Keep follow-up moving", "Movena reminds the right person and escalates overdue follow-ups to you."],
      ["See where enquiries go", "Track contacted, trialled, converted and lost by location. Replies stay with the lead."],
    ],
    example: "A follow-up you approve",
    steps: [
      { title: "Set the next step", detail: "Assign the person and a due time.", mode: "Your team" },
      { title: "Review Movena’s draft", detail: "Optional drafting uses approved gym facts and may include a screened latest email reply. Read it, edit it and approve it before anything is sent.", mode: "You approve" },
      { title: "Keep the conversation together", detail: "Replies return to the lead, alongside their place in your funnel.", mode: "Your team" },
    ],
    note: "The draft is a starting point. You have the final say before it is sent.",
  },
  {
    id: "team", label: "The team", title: "Keep your team on track.",
    description: "The group chat moves on. The work still needs doing. Give every task a person, a location and a place on the board.",
    features: [
      ["See what is open. And overdue.", "Move tasks across your Kanban board as work progresses. Keep comments with the work."],
      ["Give the right access", "Choose which coaches and front desk staff can manage memberships and payments at their locations."],
    ],
    example: "From assignment to done",
    steps: [
      { title: "Assign the task", detail: "Choose the staff member and location.", mode: "Your team" },
      { title: "Keep everyone up to date", detail: "Move the task as work progresses. Add comments where they belong.", mode: "Your team" },
      { title: "Know what is still open", detail: "Keep open and overdue tasks in view.", mode: "You" },
    ],
    note: "Grows with you. One location today, five tomorrow. Keep the same account and data as you add more locations.",
  },
] as const;
