export const businessTypes = [
  {
    name: "Functional fitness",
    description:
      "Put the class workout on a paired TV. Coaches can start the timer, pause between rounds and show exercise demos where available.",
    capabilities: ["Timetable and waitlists", "TV workouts", "Interval timers"],
  },
  {
    name: "Strength and conditioning",
    description:
      "Swap a lift in one member’s workout just for today. Log each set as they train and keep the rest of their program in place.",
    capabilities: ["Workout builder", "Movement history", "Personal bests"],
  },
  {
    name: "Pilates and yoga",
    description:
      "Keep class capacity, bookings, waitlists, memberships and class packs together. Members can book or cancel from their phone while your team works from one timetable.",
    capabilities: ["Class capacity", "Memberships and packs", "Member app"],
  },
  {
    name: "Boxing and martial arts",
    description:
      "Manage recurring memberships, scheduled sessions, waivers and check-ins without separating the front desk from the coaching floor.",
    capabilities: ["Memberships", "Waivers", "Check-in"],
  },
  {
    name: "Personal training",
    description:
      "Where recurring bookings are enabled, preview four weeks of PT with the same coach. Compare assessment results and see when each member is due for a re-test.",
    capabilities: ["Individual programs", "Recurring PT", "Assessments"],
  },
  {
    name: "24/7 and unstaffed gyms",
    description:
      "Connect eligible memberships and bookings to Kisi door access so reception does not maintain a separate door list. Kisi and your installer remain responsible for the physical access setup.",
    capabilities: [
      "Kisi integration",
      "Membership eligibility",
      "Booking access",
    ],
  },
  {
    name: "Multi-discipline gyms",
    description:
      "Keep one member record across disciplines. Choose who can handle membership changes and refunds at each location.",
    capabilities: ["One member record", "Team roles", "Multiple locations"],
  },
] as const;

export const supportedDisciplines = [
  "CrossFit",
  "Functional Fitness",
  "Strength & Conditioning",
  "Strength & Bodybuilding",
  "Olympic Lifting",
  "Powerlifting",
  "Pilates",
  "Yoga",
  "Mobility & Recovery",
  "Boxing & Kickboxing",
  "Martial Arts",
  "Bootcamp",
  "Running & Endurance",
  "Cycling",
  "Swimming",
  "Dance & Movement",
  "Sports Performance",
  "Personal Training",
] as const;
