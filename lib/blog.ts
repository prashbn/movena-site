export type BlogSection = {
  heading: string;
  paragraphs: readonly string[];
  bullets?: readonly string[];
  /** Shown after the bullets. */
  closing?: readonly string[];
};

export type BlogSource = {
  label: string;
  publisher: string;
  url: string;
};

export type BlogPost = {
  slug: string;
  category:
    | "Wellbeing"
    | "Strength"
    | "Performance"
    | "Operations"
    | "Payments"
    | "Retention"
    | "Product"
    | "Buying guide";
  title: string;
  description: string;
  excerpt: string;
  published: string;
  modified?: string;
  publishedLabel: string;
  readingTime: string;
  image: string;
  imageAlt: string;
  imageFit?: "cover" | "cover-top" | "contain";
  introduction: readonly string[];
  sections: readonly BlogSection[];
  safetyNote: string;
  sources: readonly BlogSource[];
};

export const blogPosts = [
  {
    slug: "movement-and-mental-health",
    category: "Wellbeing",
    title: "Movement and mental health: a practical, pressure-free guide",
    description:
      "A practical guide to using everyday movement to support mental wellbeing without turning exercise into another source of pressure.",
    excerpt:
      "Movement can support mood, sleep and connection. It does not need to be intense, perfect or measured to count.",
    published: "2026-08-31",
    publishedLabel: "31 August 2026",
    readingTime: "6 minute read",
    image: "/assets/photos/after-session-1800.jpg",
    imageAlt:
      "Three gym members sitting together and talking after a training session",
    introduction: [
      "Movement can be one useful part of looking after mental wellbeing. It can create a change of scene, a point of connection and a little more structure in the day. It is not a cure, and it should not become another standard you have to meet.",
      "The most useful starting point is usually not the hardest session. It is the form of movement you can return to with the least friction.",
    ],
    sections: [
      {
        heading: "Start with the smallest useful dose",
        paragraphs: [
          "When energy or motivation is low, a full workout can feel impossibly far away. Shrink the task. A short walk, a few minutes outside, an easy mobility sequence or arriving at the gym just to warm up can be enough for today.",
          "Starting slowly in a setting that feels comfortable is consistent with Healthdirect guidance. Enjoyment matters too: an activity you do willingly is more useful than an ideal plan you avoid.",
        ],
        bullets: [
          "Choose a time and place that feels predictable.",
          "Make the first step very small: shoes on, one song, one lap or one exercise.",
          "Stop while the experience still feels manageable.",
        ],
      },
      {
        heading: "Use movement for connection, not punishment",
        paragraphs: [
          "Training beside other people can add routine and social contact even when nobody talks about mental health. A familiar class, coach or walking partner may make showing up easier.",
          "Try to avoid using exercise to make up for food, a missed session or a difficult day. A supportive routine leaves room for rest and does not turn your body into a problem to solve.",
        ],
      },
      {
        heading: "Notice what changes",
        paragraphs: [
          "You do not need a perfect streak or a dashboard of numbers. Pay attention to simple signals: whether you feel a little calmer after moving, sleep more easily, enjoy being around people, or find it easier to begin the next task.",
          "If a type of training reliably leaves you more anxious, depleted or preoccupied, that is useful information. Change the intensity, the environment or the activity rather than forcing the same plan.",
        ],
      },
      {
        heading: "Movement is support, not a replacement for care",
        paragraphs: [
          "Exercise can sit alongside professional mental-health care, medication, sleep, relationships and practical support. It should not be presented as a substitute for treatment.",
          "If distress is persistent, worsening or affecting daily life, speak with a GP or qualified mental-health professional. If you need immediate help in Australia, call 000. Lifeline is available on 13 11 14 and Beyond Blue on 1300 22 4636.",
        ],
      },
    ],
    safetyNote:
      "General information only. This article is not medical advice and movement is not a substitute for mental-health care. Choose an activity appropriate for you and seek professional support when you need it.",
    sources: [
      {
        label: "Exercise and mental health",
        publisher: "Healthdirect Australia",
        url: "https://www.healthdirect.gov.au/exercise-and-mental-health",
      },
      {
        label: "Recommendations for adults aged 18 to 64",
        publisher: "Australian Government Department of Health, Disability and Ageing",
        url: "https://www.health.gov.au/topics/physical-activity/24-hour-movement-guidelines-for-all-australians/recommendations-for-adults-18-to-64-years",
      },
    ],
  },
  {
    slug: "strength-training-for-everyday-movement",
    category: "Strength",
    title: "Strength training for everyday movement",
    description:
      "A beginner-friendly approach to building useful strength for lifting, carrying, climbing and moving with confidence.",
    excerpt:
      "Build strength around the movements daily life asks for: standing, lifting, pushing, pulling, carrying and staying steady.",
    published: "2026-08-31",
    publishedLabel: "31 August 2026",
    readingTime: "7 minute read",
    image: "/article-photos/strength-coaching-1600.jpg",
    imageAlt: "A coach taking notes while a member holds a barbell at the shoulders",
    imageFit: "cover-top",
    introduction: [
      "Useful strength is not limited to a barbell total. It is the capacity to get up from a chair, carry awkward bags, climb stairs, lift something from the floor and keep doing the activities you enjoy.",
      "Strength training uses resistance from body weight, bands, machines or free weights. The best starting method is the one you can perform safely, control and repeat consistently.",
    ],
    sections: [
      {
        heading: "Train patterns, not just body parts",
        paragraphs: [
          "A balanced beginner program can be organised around a few broad movement patterns. The exact exercise matters less than finding a version that suits your current ability and equipment.",
        ],
        bullets: [
          "Sit and stand: a squat to a box, chair sit-to-stand or leg press.",
          "Hinge and lift: a light deadlift pattern or hip hinge.",
          "Push and pull: a wall push-up, machine press, cable row or band row.",
          "Carry and brace: a comfortable carry, supported hold or controlled trunk exercise.",
          "Step and balance: a low step-up or another stable single-leg pattern.",
        ],
      },
      {
        heading: "Keep the first sessions simple",
        paragraphs: [
          "Choose four to six movements and use a resistance that lets you move with control. One or two comfortable sets can be a perfectly reasonable beginning. Finish with the sense that you could have done a little more.",
          "Australian movement guidelines recommend muscle-strengthening activity on two or more days each week for adults. That is a population-level guide, not a demand to train hard every second day. Recovery, experience and health all affect what is appropriate.",
        ],
      },
      {
        heading: "Progress one thing at a time",
        paragraphs: [
          "Progress does not always mean adding weight. You might use a slightly larger range of motion, add a controlled repetition, improve balance, or perform the same work with more confidence.",
          "Small changes make it easier to understand how your body responds. If every variable changes at once, it is harder to tell what helped and what was too much.",
        ],
      },
      {
        heading: "Know when to adjust",
        paragraphs: [
          "Muscles may feel tired after unfamiliar work, but sharp pain, dizziness, chest pain or a sudden loss of function are not signals to push through. Stop and seek appropriate medical advice.",
          "If you are returning after injury, live with a chronic condition, are pregnant, or are unsure where to start, a GP, physiotherapist or accredited exercise professional can help tailor the plan.",
        ],
      },
      {
        heading: "Consistency is the useful metric",
        paragraphs: [
          "A modest session repeated across months usually offers more than an ambitious session that makes the next week impossible. Record enough to remember what you did, then look for gradual improvement rather than constant personal records.",
        ],
      },
    ],
    safetyNote:
      "General information only. This is not an individual exercise prescription. Start with manageable resistance and seek qualified guidance if you have pain, an injury, a health condition or concerns about beginning strength training.",
    sources: [
      {
        label: "Strength training for beginners",
        publisher: "Healthdirect Australia",
        url: "https://www.healthdirect.gov.au/strength-training-for-beginners",
      },
      {
        label: "Recommendations for adults aged 18 to 64",
        publisher: "Australian Government Department of Health, Disability and Ageing",
        url: "https://www.health.gov.au/topics/physical-activity/24-hour-movement-guidelines-for-all-australians/recommendations-for-adults-18-to-64-years",
      },
    ],
  },
  {
    slug: "how-to-fuel-for-hyrox",
    category: "Performance",
    title: "How to fuel for HYROX training and race day",
    description:
      "A food-first, practical guide to fuelling HYROX training and race day without relying on complicated supplement stacks.",
    excerpt:
      "Match food and fluids to the work, practise the plan in training, and keep race day familiar.",
    published: "2026-08-31",
    publishedLabel: "31 August 2026",
    readingTime: "8 minute read",
    image: "/assets/photos/kettlebell-carry-1000.jpg",
    imageAlt: "An athlete carrying kettlebells during a gym training session",
    introduction: [
      "HYROX alternates eight one-kilometre runs with eight functional workout stations. That mix asks for sustained running, repeated high-force efforts and the ability to keep working when fatigue accumulates.",
      "There is no single perfect menu. Body size, pace, race duration, climate, gut tolerance and dietary needs all change the plan. The safest useful principle is to practise a simple food-and-fluid routine during training before relying on it on race day.",
    ],
    sections: [
      {
        heading: "Build the everyday base first",
        paragraphs: [
          "Regular meals do more of the work than a last-minute supplement. Include carbohydrate-rich foods to support running and hard sessions, protein-containing foods across the day for recovery, and a varied mix of fruit, vegetables, grains and other foods you tolerate well.",
          "Training with too little energy can make quality work and recovery harder. If you are frequently exhausted, losing weight unintentionally, getting recurrent injuries or noticing changes in menstrual function, seek advice from a GP or Accredited Sports Dietitian.",
        ],
      },
      {
        heading: "Before a demanding session",
        paragraphs: [
          "For key sessions, arrive having eaten rather than trying to rescue the workout halfway through. A familiar meal a few hours beforehand can centre on carbohydrate, include some protein and avoid unusually large amounts of fat, fibre or spice if those upset your stomach.",
          "If the last meal was early, a smaller familiar snack closer to training may help. Test timing and portions during ordinary sessions; gut comfort is part of preparation.",
        ],
        bullets: [
          "Porridge with banana and yoghurt.",
          "Toast with eggs and fruit.",
          "Rice or pasta with a familiar lean protein.",
          "A simple sandwich, fruit or cereal-based snack when less time is available.",
        ],
      },
      {
        heading: "During longer or harder work",
        paragraphs: [
          "Water may be enough for many shorter sessions. During longer, hotter or more demanding work, some athletes benefit from fluid that also provides carbohydrate and electrolytes. The Australian Institute of Sport notes that sports drinks are designed to provide fluid and carbohydrate together, but that does not make them necessary for every session.",
          "Practise with the exact product and amount you intend to use. More is not automatically better, and trying an unfamiliar gel or concentrated drink on race day is an avoidable gamble.",
        ],
      },
      {
        heading: "Race morning: familiar beats clever",
        paragraphs: [
          "Use a pre-race meal you have already tolerated before a race-specific training session. Leave enough time to feel comfortable at the start, then use a small familiar top-up only if you know it works for you.",
          "Start normally hydrated rather than drinking excessive amounts at once. Your plan should account for venue temperature, expected race time and access to aid stations. Individual sweat losses vary, so rigid fluid targets copied from another athlete can be unhelpful.",
        ],
      },
      {
        heading: "After training and racing",
        paragraphs: [
          "Begin recovery with a normal meal or snack that contains carbohydrate, protein and fluid. The goal is to restore energy, support adaptation and make the next meal easy, not to find a magical thirty-minute window.",
          "Supplements are optional, not the foundation. The AIS recommends a food-first approach and notes that supplement decisions should be made carefully. Athletes subject to anti-doping rules should be especially cautious and seek qualified advice.",
        ],
      },
    ],
    safetyNote:
      "General information only. This article is not personalised sports-nutrition or medical advice. An Accredited Sports Dietitian can tailor a plan for allergies, gastrointestinal problems, diabetes, eating-disorder history, performance goals or other individual needs.",
    sources: [
      {
        label: "The Fitness Race",
        publisher: "HYROX",
        url: "https://hyrox.com/the-fitness-race/",
      },
      {
        label: "Performance Nutrition HQ modules",
        publisher: "Australian Institute of Sport",
        url: "https://www.ais.gov.au/nutrition/performance-nutrition-hq-modules",
      },
      {
        label: "Athlete supplement resources",
        publisher: "Australian Institute of Sport",
        url: "https://www.ais.gov.au/nutrition/supplements/athlete-resources",
      },
      {
        label: "Low energy availability education",
        publisher: "Australian Institute of Sport",
        url: "https://www.ais.gov.au/fphi/education",
      },
    ],
  },
  {
    slug: "running-a-24-7-gym-without-reception",
    category: "Operations",
    title: "Running a 24/7 gym without a reception desk",
    description:
      "A practical guide to the boundary between membership software, Kisi access control and the wider safety setup required for an unstaffed gym.",
    excerpt:
      "Membership software can automate who is eligible to enter. It does not replace the doors, monitoring or operating plan around them.",
    published: "2026-09-02",
    publishedLabel: "2 September 2026",
    readingTime: "6 minute read",
    image: "/assets/photos/gym-floor-1600.jpg",
    imageAlt:
      "An open gym floor with racks, benches and a roller door between sessions",
    introduction: [
      "A 24/7 gym needs two systems to agree: the membership system decides who is eligible, and the physical access system decides whether the door opens. Treating those as the same system hides an important operational boundary.",
      "Movena connects eligible memberships and bookings to Kisi. That can remove the reception-managed door list, but it does not turn membership software into a complete security or unstaffed-facility plan.",
    ],
    sections: [
      {
        heading: "Start with the eligibility rule",
        paragraphs: [
          "Decide which memberships should include facility access, which locations they cover and whether a booking can create time-bounded access. The rule should be understandable before it is automated.",
          "With the Movena and Kisi connection, an enrolled member can receive access from an eligible active membership or booking. When the entitlement ends, the related access ends; suspending access prevents entry until it is restored.",
        ],
      },
      {
        heading: "Keep the door system authoritative",
        paragraphs: [
          "Kisi remains authoritative for doors, hardware, opening schedules and physical access restrictions. Movena supplies the membership and booking eligibility. It does not directly operate an electronic strike, turnstile or maglock.",
          "That separation is useful. A membership change can flow into access without your team maintaining another list, while door behaviour remains inside the system designed to manage it.",
        ],
      },
      {
        heading: "Know who supplies what",
        paragraphs: [
          "You purchase the Kisi hardware and Kisi subscription directly from Kisi. Installation, hardware warranty and door support sit between your business, Kisi and your installer. Movena charges separately for its Access Control integration and the day-to-day eligibility automation.",
        ],
        bullets: [
          "Ask Kisi and your installer to specify the hardware for each door.",
          "Document opening schedules, staff overrides and what happens during an outage.",
          "Test membership expiry, cancellation, suspension and booking-based access before relying on them.",
        ],
      },
      {
        heading: "Build the operating plan around the access path",
        paragraphs: [
          "Unstaffed access also requires decisions about emergency entry, incident response, monitoring, insurance, member conduct and the legal and safety obligations that apply to your facility. Those responsibilities remain with the gym operator and the relevant specialists.",
          "The practical goal is narrower and more valuable: routine eligibility should update without reception copying membership changes into a separate door list.",
        ],
      },
    ],
    safetyNote:
      "General information only. Access automation does not replace a site-specific security, safety, emergency-response or legal review. Kisi and your installer should specify the physical access setup for your facility.",
    sources: [
      {
        label: "Movena integration",
        publisher: "Kisi Marketplace",
        url: "https://www.getkisi.com/integrations/movena",
      },
      {
        label: "Movena setup guide",
        publisher: "Kisi Documentation",
        url: "https://docs.kisi.io/marketplace/fitness/movena/",
      },
      {
        label: "Frequently asked questions",
        publisher: "Movena",
        url: "https://movena.com.au/faq/",
      },
    ],
  },
  {
    slug: "australian-gym-software-migration-checklist",
    category: "Operations",
    title: "An Australian gym-software migration checklist",
    description:
      "A practical checklist for moving members, memberships and contact details without treating migration as a one-click export.",
    excerpt:
      "A clean migration starts with knowing what you have, what must move and who will verify it before the old system is switched off.",
    published: "2026-09-02",
    modified: "2026-12-31",
    publishedLabel: "2 September 2026",
    readingTime: "7 minute read",
    image: "/article-photos/gym-team-member-1600.jpg",
    imageAlt: "A smiling gym team member standing on the gym floor with arms folded",
    imageFit: "cover-top",
    introduction: [
      "Changing gym software is not mainly a file-format problem. It is an operating change involving membership rules, future payments, staff habits and the records members expect you to retain.",
      "Every platform exports data differently. The safest approach is to agree the scope, inspect the real export and rehearse the transition before choosing a final cutover date.",
    ],
    sections: [
      {
        heading: "List the records that matter",
        paragraphs: [
          "Begin with members, contact details, membership status and the plans or packs attached to each person. Then identify attendance, waivers, payment references, notes and any other history your team needs after the move.",
          "Separate essential operational records from material you only need to archive. Moving everything without deciding how it will be used can create a new system full of old clutter.",
        ],
      },
      {
        heading: "Export early and inspect the real file",
        paragraphs: [
          "Request an export before the final week. Check whether dates, phone numbers, plan names and active or cancelled states are consistent. Look for duplicated people and values that only make sense inside the old platform.",
          "Import member contact details into Movena from a CSV file. Before you save, you can see who will be added and which rows need fixing. Plans and balances aren’t imported, so assign each member’s plan from your own records. If you need help with the move, we can work through your export with you.",
        ],
      },
      {
        heading: "Rehearse the operating day",
        paragraphs: [
          "Use a small test set to check the activities staff perform most often: finding a member, checking them in, confirming a membership, viewing a booking and understanding what happens when a payment fails.",
        ],
        bullets: [
          "Nominate one person to approve the migrated totals and member counts.",
          "Document what staff should do in the old and new systems during the transition.",
          "Choose a quiet cutover window and keep a named rollback decision-maker available.",
        ],
      },
      {
        heading: "Keep the old system long enough to verify",
        paragraphs: [
          "Do not cancel access to the previous platform before you have checked the agreed records in the new one and completed any retention or export obligations. Record the final export date and store the archive with appropriate access controls.",
          "Tell members only what they need to know: when to use the new app, whether they need to take an action, and where to get help. A short, accurate message is better than a feature announcement during cutover.",
        ],
      },
    ],
    safetyNote:
      "General information only. Migration scope, privacy, financial records and retention obligations vary by business. Confirm your requirements before decommissioning an existing system.",
    sources: [
      {
        label: "Frequently asked questions",
        publisher: "Movena",
        url: "https://movena.com.au/faq/",
      },
      {
        label: "Privacy Policy",
        publisher: "Movena",
        url: "https://movena.com.au/legal/privacy/",
      },
      {
        label: "Australian Privacy Principles guidelines",
        publisher: "Office of the Australian Information Commissioner",
        url: "https://www.oaic.gov.au/privacy/australian-privacy-principles-guidelines",
      },
    ],
  },
  {
    slug: "card-becs-payto-for-gym-memberships",
    category: "Payments",
    title: "Card, BECS and PayTo for gym memberships",
    description:
      "A plain-language guide to the payment methods Australian gym owners can offer through Movena and the operational differences between them.",
    excerpt:
      "The useful question is not which payment method wins. It is which mix suits your members, cash flow and follow-up process.",
    published: "2026-09-02",
    modified: "2026-12-31",
    publishedLabel: "2 September 2026",
    readingTime: "6 minute read",
    image: "/assets/photos/pilates-class-1600.jpg",
    imageAlt: "A Pilates class training together on reformers",
    introduction: [
      "Australian gyms can offer members card, BECS direct debit or PayTo through Movena. Each method can support recurring payments, but confirmation, member authorisation and failure handling are not identical.",
      "Payments settle into the gym’s own Stripe account. Stripe sets and discloses its processing fees; Movena’s published pricing separately states its platform administration fee on applicable Movena-processed payments.",
    ],
    sections: [
      {
        heading: "Card payments",
        paragraphs: [
          "Cards are familiar to members and usually provide quick confirmation. They can also expire or be replaced, so the operating question is how clearly failed payments appear and how your team follows them up.",
          "Compare the current Stripe fee and dispute settings in your own account rather than relying on an old screenshot or a fee quoted without context.",
        ],
      },
      {
        heading: "BECS direct debit",
        paragraphs: [
          "BECS Direct Debit lets an Australian customer authorise recurring debits from an Australian bank account. It is a delayed-notification method: Stripe notes that final success or failure can take several business days.",
          "The mandate and notification process matters. Make sure members understand the debit arrangement and that your team does not treat a processing payment as final before it is confirmed.",
        ],
      },
      {
        heading: "PayTo",
        paragraphs: [
          "PayTo lets a customer authorise a payment agreement through their bank app or online banking. Stripe describes it as an Australian real-time payment method that supports one-time and recurring payments, while still returning final payment status asynchronously.",
          "Eligibility and bank support can vary, so enable it based on what is available in your Stripe account and test the member experience before making it your default path.",
        ],
      },
      {
        heading: "Choose the mix, then design the follow-up",
        paragraphs: [
          "You do not have to force every member onto the same rail. Choose the methods you offer, explain them plainly and decide what staff do when a payment remains processing or fails.",
        ],
        bullets: [
          "Check current processing fees and settlement behaviour in Stripe.",
          "Keep mandate and member-notification requirements in the operating checklist.",
          "Make failed payments visible to the team responsible for follow-up.",
          "Connect Xero directly, or reconcile with exports for QuickBooks or MYOB.",
        ],
      },
    ],
    safetyNote:
      "General information only. Payment-method availability, fees, settlement timing, disputes and verification requirements can change. Check the current settings and documentation in your Stripe account before making a commercial decision.",
    sources: [
      {
        label: "Australia BECS Direct Debit payments",
        publisher: "Stripe Documentation",
        url: "https://docs.stripe.com/payments/au-becs-debit",
      },
      {
        label: "PayTo payments",
        publisher: "Stripe Documentation",
        url: "https://docs.stripe.com/payments/payto",
      },
      {
        label: "Movena pricing",
        publisher: "Movena",
        url: "https://movena.com.au/pricing/",
      },
    ],
  },
  {
    slug: "notice-member-drift-before-cancellation",
    category: "Retention",
    title: "Notice member drift before cancellation",
    description:
      "A practical way to use attendance and training history as a prompt for thoughtful member follow-up without pretending that a dashboard knows the whole story.",
    excerpt:
      "A missed fortnight is a signal, not a verdict. Make it visible, add context and let a person decide what happens next.",
    published: "2026-09-02",
    modified: "2026-12-31",
    publishedLabel: "2 September 2026",
    readingTime: "5 minute read",
    image: "/article-photos/packing-up-1600.jpg",
    imageAlt: "A member checking a phone beside a gym bag and treadmills",
    imageFit: "cover-top",
    introduction: [
      "Cancellation is often the first clear administrative event, but it may not be the first sign that a member’s routine has changed.",
      "Attendance can make that change visible sooner without claiming to explain why it happened.",
    ],
    sections: [
      {
        heading: "See whose attendance has changed",
        paragraphs: [
          "In Movena, Retention shows members whose attendance has changed. These are factual prompts for your team to assign, snooze and resolve, not predictions that someone will cancel. Your team decides when to reach out.",
        ],
      },
      {
        heading: "Read the record before reaching out",
        paragraphs: [
          "Check the member’s recent bookings, messages, membership status and training history. A holiday, injury note, planned break or already-resolved conversation changes what a helpful follow-up looks like.",
          "Do not turn a flag into a diagnosis. Check whether it reflects no classes attended or simply no recent attendance records. Neither tells you why the member’s routine changed or whether they want to discuss it.",
        ],
      },
      {
        heading: "Make contact human",
        paragraphs: [
          "A useful message sounds like it came from someone who knows the member. Keep it brief, acknowledge the gap without pressure, and give the member an easy way to say what they need.",
          "Movena does not send retention messages or reminders automatically. Logging an email or SMS follow-up records what your team did; it does not send that email or SMS.",
        ],
        bullets: [
          "Assign follow-up to a named staff member.",
          "Reference context only when it is relevant and appropriate.",
          "Record the outcome so another staff member does not repeat the same message.",
        ],
      },
      {
        heading: "Look for operating patterns",
        paragraphs: [
          "Individual conversations matter, but the list can also reveal recurring friction: a timetable change, an overcrowded class, a program gap or a payment issue. Review themes without exposing personal notes more broadly than necessary.",
          "Retention work is strongest when the signal leads back to a change your team can make, not simply a larger volume of messages.",
        ],
      },
    ],
    safetyNote:
      "General information only. Attendance data does not explain a member’s health, circumstances or intentions. Use appropriate permissions, respect privacy and keep follow-up proportionate and human.",
    sources: [
      {
        label: "The gym platform that remembers the training",
        publisher: "Movena",
        url: "https://movena.com.au/",
      },
      {
        label: "The Movena platform",
        publisher: "Movena",
        url: "https://movena.com.au/platform/",
      },
      {
        label: "Privacy Policy",
        publisher: "Movena",
        url: "https://movena.com.au/legal/privacy/",
      },
    ],
  },
  {
    slug: "questions-before-choosing-gym-software",
    category: "Buying guide",
    title: "What to ask before choosing gym software",
    description:
      "Choosing gym software in Australia: compare CRM and lead management, pricing, payments, migration, member apps, access control and data portability.",
    excerpt:
      "A feature list is easy to scan. The better questions reveal what the software costs, who controls the surrounding services and how you leave.",
    published: "2026-09-02",
    modified: "2026-12-31",
    publishedLabel: "2 September 2026",
    readingTime: "8 minute read",
    image: "/assets/photos/class-floor-1600.jpg",
    imageAlt:
      "A coach briefing members around a loaded barbell on a gym floor",
    introduction: [
      "Gym-software pages often use the same nouns: memberships, bookings, payments, reports and an app. The useful differences appear when you ask how each capability works in your operation and what sits outside the subscription.",
      "This checklist is written by Movena, so verify our answers as closely as any other provider’s. A clear limitation is more useful than a broad claim that changes meaning after the contract is signed.",
    ],
    sections: [
      {
        heading: "Choose a gym CRM before opening day",
        paragraphs: [
          "If you are opening a gym in Sydney or elsewhere in Australia, start with how an enquiry becomes a member. A gym CRM keeps the person, next step and due time together, then carries the record into membership.",
          "Ask for a demo of the whole conversation: capture an enquiry from your website or lead ads, assign a follow-up, see a reminder and record the reply. Check what happens when a follow-up is overdue and who approves an email before it is sent.",
          "Movena brings website forms, Facebook and Instagram lead ads, and Google lead forms into one lead list. Your team gets follow-up reminders, overdue follow-ups escalate to you, and replies stay with the lead. Movena drafts follow-up emails for a person to read, edit and approve. The funnel shows contacted, trialled, converted and lost by location.",
        ],
      },
      {
        heading: "How does the price grow?",
        paragraphs: [
          "Ask whether the monthly price changes with active members, staff accounts, locations, messages, transactions or feature tiers. Then ask about payment-processing fees and optional add-ons separately.",
          "Movena publishes Australian-dollar plan prices including GST, unlimited member and team accounts, and the 0.30% platform administration fee on applicable Movena-processed payments. Optional add-ons are priced for your locations when you ask.",
        ],
      },
      {
        heading: "What does a member actually use?",
        paragraphs: [
          "Open the real member app, not a slide. Check booking, cancellation, check-in, messaging and the training experience your members will return to between classes.",
          "Also ask whether the app is native, shared or custom-branded; whether both major app stores are supported; and which capabilities depend on the member’s phone or permissions.",
        ],
      },
      {
        heading: "Where do money, doors and messages live?",
        paragraphs: [
          "Specialist services may sit behind the platform. Ask whose account receives payments, who supplies access hardware, what happens when an integration is unavailable and which provider handles support for each layer.",
          "For Movena, payments settle into the gym’s own Stripe account. Kisi hardware and subscriptions are purchased directly from Kisi, while Movena handles membership and booking eligibility through its separate integration.",
        ],
      },
      {
        heading: "How do we arrive, and how do we leave?",
        paragraphs: [
          "Ask what the supplier will import, what your team must clean up, how the cutover is verified and how long the old system should remain available. Then ask for the export path before you sign.",
        ],
        bullets: [
          "Which member, membership, payment and attendance records can be imported?",
          "Can we export our data without opening a support ticket?",
          "What notice period applies, and when does termination take effect?",
          "Which capabilities are live today, and which are roadmap items?",
        ],
      },
    ],
    safetyNote:
      "General information only. Verify current pricing, contract terms, integrations and product availability with each supplier. Requirements differ between fitness businesses and jurisdictions.",
    sources: [
      {
        label: "Movena platform: gym CRM and lead management",
        publisher: "Movena",
        url: "https://movena.com.au/platform/",
      },
      {
        label: "Movena pricing",
        publisher: "Movena",
        url: "https://movena.com.au/pricing/",
      },
      {
        label: "Frequently asked questions",
        publisher: "Movena",
        url: "https://movena.com.au/faq/",
      },
      {
        label: "Terms of Service",
        publisher: "Movena",
        url: "https://movena.com.au/legal/terms/",
      },
    ],
  },
  {
    slug: "from-dashboards-to-conversations",
    category: "Product",
    title: "From dashboards to conversations",
    description:
      "Movena brings gym operations to ChatGPT and Claude, and gives members native access to sessions and supported booking actions through Siri.",
    excerpt:
      "Ask your gym. Find what matters. Give your team more time for members.",
    published: "2026-10-02",
    modified: "2026-12-31",
    publishedLabel: "2 October 2026",
    readingTime: "4 minute read",
    image: "/article-photos/member-on-phone-1600.jpg",
    imageAlt: "A woman using her phone on the gym floor",
    imageFit: "cover-top",
    introduction: [
      "Running a gym means making decisions all day. What is happening with bookings? Which sessions need attention? What does the team need to know?",
      "Until now, finding the answer usually meant opening a dashboard, choosing a report and working through filters. Movena gives you another way.",
      "Gym owners and authorised team members can now talk to their gym through ChatGPT or Claude. Members can find sessions and begin supported booking actions through Siri.",
      "Less searching. Fewer steps. More time for members.",
    ],
    sections: [
      {
        heading: "Ask your gym",
        paragraphs: [
          "Start with a question.",
          "Ask about sessions. Understand booking patterns. Explore what is happening across your operation.",
          "Movena brings the relevant information into the conversation, so you can find what matters without first working out where it lives.",
          "The dashboard is still there when you need it. It just no longer needs to be the starting point.",
        ],
      },
      {
        heading: "Members can simply ask Siri",
        paragraphs: [
          "For members, getting to their next session should feel just as simple.",
          "They can use Siri or an Apple device shortcut to find Movena sessions and begin supported booking actions through the native Movena experience.",
          "It is a faster way to act when opening an app and moving through several screens feels unnecessary.",
        ],
      },
      {
        heading: "One platform. Two conversations.",
        paragraphs: [
          "ChatGPT and Claude help gym teams understand the operation.",
          "Siri helps members interact with their sessions.",
          "Both are connected to the same Movena platform, making everyday actions feel more natural for everyone.",
        ],
      },
      {
        heading: "Access stays in your control",
        paragraphs: [
          "A simpler interface does not mean wider access.",
          "Movena continues to respect the permissions and location boundaries attached to each account. Owners and staff only see the information their role permits. Member information remains connected to the individual member and the actions they have authorised.",
          "The way you ask changes. The controls behind it do not.",
        ],
      },
      {
        heading: "Less admin. More time with members.",
        paragraphs: [
          "Movena keeps the technology in the background. Ask a question, find what matters, and get back to your gym.",
          "Less time searching through reports. Fewer steps to manage the day. More time for your team to coach, connect and help members keep moving.",
          "From dashboards to conversations.",
          "Movena brings gym operations to ChatGPT and Claude, and member sessions to Siri, all in one connected platform.",
        ],
      },
    ],
    safetyNote:
      "General information only. ChatGPT and Claude availability depends on plugin or connector availability, connection status and account permissions. Siri features require a compatible Apple device and supported settings. Movena permissions continue to apply.",
    sources: [
      {
        label: "Plugins",
        publisher: "ChatGPT Learn",
        url: "https://learn.chatgpt.com/docs/plugins",
      },
      {
        label: "App Intents",
        publisher: "Apple Developer Documentation",
        url: "https://developer.apple.com/documentation/appintents",
      },
      {
        label: "Movena integrations",
        publisher: "Movena",
        url: "https://movena.com.au/integrations/",
      },
    ],
  },
  {
    slug: "why-gyms-should-prioritise-a-sales-agent",
    category: "Operations",
    title: "Why gyms should prioritise a sales agent",
    description:
      "Before you spend more on ads, make sure every enquiry gets an answer. What a sales agent does for a gym, where your team still matters and how to start.",
    excerpt:
      "More enquiries won’t help if nobody has time to answer them. Fix the reply first, then turn up the ads.",
    published: "2026-12-25",
    modified: "2026-12-30",
    publishedLabel: "25 December 2026",
    readingTime: "5 minute read",
    image: "/article-photos/bench-chat-1600.jpg",
    imageAlt: "A gym team member talking with someone across a bench in the gym",
    imageFit: "cover-top",
    introduction: [
      "It’s 6:10 pm. Your coaches are on the floor and the front desk is checking in a full class. Someone messages to ask what a membership costs and whether beginners are welcome. By the time anyone sees it, they may have booked a visit somewhere else.",
      "A sales agent closes that gap. Here, that means software that answers new enquiries using information your gym has approved, helps people arrange a visit and brings in your team when a person is needed. It works beside your team. It doesn’t replace them.",
    ],
    sections: [
      {
        heading: "You’ve already paid for the enquiry",
        paragraphs: [
          "An ad, your website, a referral or years of good coaching brought that person to you. When the message goes unanswered, all of that work stops there.",
          "Slow replies aren’t only a gym problem. Research published in Harvard Business Review looked at how companies handle online enquiries and found that most weren’t responding nearly fast enough. A gym can have it harder than most, because the people who could reply are busy coaching.",
        ],
      },
      {
        heading: "Your busiest hours are the hardest time to reply",
        paragraphs: [
          "People often ask about joining before work, at lunch or in the evening. Those can be the same hours your team is running classes. You can ask a coach to check messages between sets, but the members in front of them deserve their attention.",
          "A sales agent can answer the simple questions straight away: opening hours, prices, what to bring, what happens on a first visit. Your team picks up the conversations that need a person.",
        ],
      },
      {
        heading: "What a good sales agent does",
        paragraphs: [
          "The best one is not the one that talks the most. Look for one that knows what your gym has approved, and knows when to stop.",
        ],
        bullets: [
          "It answers from information your gym has approved and never makes up a price or a promise.",
          "It replies where the person asked, such as text message, WhatsApp, Instagram or email.",
          "It offers a real time from your timetable and waits for a clear yes before booking.",
          "It hands over to a named person when it doesn’t have an answer.",
          "It stops when someone asks it to, or when your team takes over.",
        ],
      },
      {
        heading: "Why it comes before more advertising",
        paragraphs: [
          "If some of your enquiries wait a day for a reply, a bigger ad budget buys more people waiting. Answer the enquiries you already have, then see how many visits and memberships they become.",
          "You’ll also learn something from the questions. If ten people ask about parking or beginner classes in a month, put the answer on your website and in your ads.",
        ],
      },
      {
        heading: "Where your team still matters",
        paragraphs: [
          "Joining a gym can be a big step. Someone who is nervous, coming back after an injury or unhappy about a bill should speak with a person. So should anyone who asks for one.",
          "Decide those handovers before you start. Give each location someone who owns them, and agree how quickly they’ll reply. A fast first answer followed by two days of silence is still a slow reply.",
        ],
      },
      {
        heading: "Start small",
        paragraphs: [
          "You don’t need to automate everything on day one. Begin with your own approval on every reply. Loosen it when you trust the answers.",
          "Follow-up messages that promote your gym have rules. In Australia, check that you have consent, say who you are and make it easy to opt out. Make sure your privacy policy explains how you handle enquiries too.",
        ],
        bullets: [
          "Write down the ten questions people ask most, with answers your team agrees on.",
          "Choose one goal for a new enquiry, such as a consultation or a first class.",
          "Name the person at each location who takes over.",
          "Test it with your own questions, including awkward ones.",
          "After a month, compare enquiries, visits attended and new members by location.",
        ],
      },
      {
        heading: "How it works in Movena",
        paragraphs: [
          "Movena’s lead workflow answers enquiries by email, SMS and WhatsApp, using information your gym approves. You choose whether replies go out automatically or wait for your team. Instagram and Facebook Messenger are coming soon.",
          "It can offer a consultation by email or SMS and book it when the person replies YES to that time. Questions without an approved answer go to your team.",
          "The lead workflow is an optional add-on for each location. Lead capture, reminders and your lead list are included in every plan.",
        ],
      },
    ],
    safetyNote:
      "General information only. This article isn’t legal advice. Check your privacy and marketing obligations before you send automated messages.",
    sources: [
      {
        label: "The Short Life of Online Sales Leads",
        publisher: "Harvard Business Review",
        url: "https://hbr.org/2011/03/the-short-life-of-online-sales-leads",
      },
      {
        label: "Avoid sending spam",
        publisher: "Australian Communications and Media Authority",
        url: "https://www.acma.gov.au/avoid-sending-spam",
      },
      {
        label: "Movena gym CRM and lead management",
        publisher: "Movena",
        url: "https://movena.com.au/gym-crm/",
      },
    ],
  },
  {
    slug: "late-cancellation-and-no-show-fees",
    category: "Operations",
    title: "How late cancellation and no-show fees help your gym",
    description:
      "A full class with empty spots costs more than one visit. How a late cancellation or no-show fee gets spots back to members who want them, how to keep it fair and how to start.",
    excerpt:
      "A fee isn’t there to make money. It’s there so the spot goes to someone who’ll use it.",
    published: "2026-12-30",
    publishedLabel: "30 December 2026",
    readingTime: "4 minute read",
    image: "/article-photos/coach-studio-1600.jpg",
    imageAlt: "A coach in a dark T-shirt standing with his hands on his hips",
    imageFit: "cover-top",
    introduction: [
      "It’s 5:55 am. The 6 am class is full, with three people on the waitlist. Nine people walk in. Three spots stay empty, and the three who wanted them are still at home.",
      "A late cancellation fee or a no-show fee gives members a reason to cancel while someone else can still take the spot. It works best when you rarely have to charge it.",
    ],
    sections: [
      {
        heading: "An empty spot costs more than one visit",
        paragraphs: [
          "The member on the waitlist missed a class they wanted. Your coach planned the session for twelve and ran it for nine. If it keeps happening, members stop trusting the word “full” and stop joining the waitlist.",
          "None of that appears as a line in your accounts. It can show up later, as members who book less often and classes that are harder to plan.",
        ],
      },
      {
        heading: "The fee is about the spot, not the money",
        paragraphs: [
          "A booking is a promise to turn up. Without a deadline, cancelling ten minutes before class costs the member nothing and costs someone else their place. A fee after the deadline changes when people cancel, and an early cancellation gives the waitlist time to move.",
          "Judge it by attendance, not by what it collects. When the fee is working, the number of people booked and the number in the room move closer together, and you charge it less often.",
        ],
      },
      {
        heading: "Make it feel fair",
        paragraphs: [
          "Members accept a rule they understood before they booked. They resent one they first see on a bank statement.",
        ],
        bullets: [
          "Set a clear deadline that gives people time to change their plans.",
          "Keep the amount modest. It should make someone think, not punish them.",
          "Apply it the same way to everyone on the plans it covers.",
          "Decide what happens to the visit as well as the fee, so a member isn’t surprised twice.",
          "Don’t charge someone you moved in from the waitlist at short notice.",
        ],
      },
      {
        heading: "Tell members before you switch it on",
        paragraphs: [
          "A fee belongs in the terms a member agrees to, along with their permission to charge the payment method you hold. Tell your current members in writing before it starts. Say when it applies and how much it is.",
          "In Australia, consumer law looks at whether a term in a standard contract is fair. A fee far beyond what the missed spot costs your gym is harder to defend than a modest one. Read the ACCC’s guidance and get advice on your own terms.",
        ],
      },
      {
        heading: "Where your team still matters",
        paragraphs: [
          "A member is unwell. The trains stopped. Your gym cancelled the class, or a coach marked the wrong person absent. A fee that ignores those moments does more harm than the empty spot did.",
          "Give someone the authority to waive a fee, and ask them to note why. If your coaches mark attendance in a hurry, check no-shows before anything is charged. When you get one wrong, put it right quickly.",
        ],
      },
      {
        heading: "Start small",
        paragraphs: [
          "You don’t need a fee on every session. Begin where an empty spot costs someone else a place.",
        ],
        bullets: [
          "Start with the classes that fill and have a waitlist.",
          "Choose one fee first. A late cancellation fee is the easier one to explain.",
          "Review each fee yourself for the first month before you charge automatically.",
          "After a month, compare booked places with attendance for those classes.",
        ],
      },
      {
        heading: "How it works in Movena",
        paragraphs: [
          "An owner sets a late cancellation fee, a no-show fee or both for each location. Choose the plans and packages they apply to, and whether a late cancellation uses the member’s visit or gives it back.",
          "Choose whether Movena charges the fee automatically after 24 hours or your team reviews each one first. The member gets your gym’s fee notice by email. In an up-to-date Movena app, a member who cancels after the deadline sees the amount before they confirm.",
          "Members moved in from the waitlist aren’t charged, and one booking never has both fees. Staff with permission can waive a fee, and changing a no-show to Present cancels an unpaid one. Every fee is listed in Billing. An unpaid fee doesn’t stop a member booking or coming in.",
        ],
      },
    ],
    safetyNote:
      "General information only. This article isn’t legal advice. Check your membership terms, payment authorisations and consumer law obligations before you charge a fee.",
    sources: [
      {
        label: "Contracts",
        publisher: "Australian Competition and Consumer Commission",
        url: "https://www.accc.gov.au/consumers/buying-products-and-services/contracts",
      },
      {
        label: "Unfair contract terms",
        publisher: "Australian Competition and Consumer Commission",
        url: "https://www.accc.gov.au/publications/advertising-and-selling-guide/advertising-and-selling-guide/other-prohibited-sales-practices/unfair-contract-terms",
      },
      {
        label: "The Movena platform",
        publisher: "Movena",
        url: "https://movena.com.au/platform/",
      },
    ],
  },
  {
    slug: "choose-your-spot-reformer-floor-plans",
    category: "Operations",
    title: "The race for the favourite reformer, and how to end it",
    description: "Regulars arrive early to claim a machine and newcomers get what’s left. How choosing a spot at booking helps reformer and spin studios, and how to start.",
    excerpt: "Members shouldn’t have to arrive early to get the spot they like. Let them choose it when they book.",
    published: "2027-01-01",
    publishedLabel: "1 January 2027",
    readingTime: "4 minute read",
    image: "/home-pilates/class-1600.jpg",
    imageAlt: "A group Pilates class on reformers in a studio with windows along one wall",
    introduction: [
      "The reformer class starts at 6 am. By 5:45 there’s a line at the door. Nobody is early for the warm-up. They want the reformer by the window, and whoever walks in first gets it.",
      "It looks harmless, and some of it is. But in a race for places, the member who has been coming for years beats the one trying your studio for the first time. Let people choose their spot when they book, and it’s settled before anyone leaves home.",
    ],
    sections: [
      {
        heading: "The scramble costs more than a few minutes",
        paragraphs: [
          "Think about it from the new member’s side. They arrive on time, and every machine they’d have picked has a towel on it. They end up in the front row, where everyone can watch them learn. That’s a hard way to start.",
          "Your coach pays for it too. The minutes before class are for greeting people, asking about a sore shoulder and setting springs. They shouldn’t go on settling who was there first.",
        ],
      },
      {
        heading: "People have good reasons for a favourite",
        paragraphs: [
          "One member wants to be near the coach. Another wants the back row. Someone else needs the end machine because it’s easier to get on and off. When they can choose, they know it’s sorted before they arrive.",
          "It’s fairer as well. The window goes to the person who booked it, not the person who lives closest.",
        ],
      },
      {
        heading: "Draw the room the way members see it",
        paragraphs: [
          "A floor plan doesn’t need to be an architect’s drawing. It needs to be a map a member recognises from the doorway.",
        ],
        bullets: [
          "Start with where the instructor stands, then add the rows.",
          "Mark the entrance, so people can tell which side is which.",
          "Keep the gaps and the aisle in.",
          "Put each spot’s code on the machine itself, so R04 on the screen is R04 in the room.",
          "Ask a coach and a member to find their usual spot. If they hesitate, change the plan.",
        ],
      },
      {
        heading: "Not every class needs every machine",
        paragraphs: [
          "A beginners’ class may run better with eight reformers than fourteen. A mixed class might use all the reformers and only two of the bikes.",
          "Decide which machines a class uses before you open bookings, and let the number of places follow. Nobody should book a spot you never meant to offer.",
        ],
      },
      {
        heading: "Plan for the machine that breaks",
        paragraphs: [
          "Sooner or later a spring goes or a pedal comes loose. Safe Work Australia’s model code says damaged equipment that poses a risk should be withdrawn from service until the risk is controlled. So the machine is out, and someone has already booked it.",
          "Tell that person early. Offer another machine of the same type if one is free. If there isn’t one, cancel their booking without a fee. A message the night before is kinder than an apology at the door.",
        ],
      },
      {
        heading: "Where your team still matters",
        paragraphs: [
          "A map can’t see that someone is nervous or coming back from an injury. A coach should still feel free to suggest a different machine on the day.",
        ],
      },
      {
        heading: "Start with one room",
        paragraphs: [
          "You don’t need to map every room at once.",
        ],
        bullets: [
          "Choose the room where people already arrive early to claim a place.",
          "Tell members the date it starts, and show them how to choose.",
          "Stop saving spots on the side. One exception and the race is back.",
          "After a month, ask your coaches whether the start of class is calmer. Ask new members how their first visit felt.",
        ],
      },
      {
        heading: "How it works in Movena",
        paragraphs: [
          "An owner or manager lays out the room once, in rows or by dragging each spot into place. Use reformers, bikes, mats, rowers or your own spot types. Add the plan to a class or private lesson and choose which machines it uses. The number of places follows.",
          "Members choose their spot when they book on the web. They see which spots are taken, but not who has them. A booking made another way gets the first available spot. Your team can see who’s where.",
          "When a booking is cancelled, its spot opens up again. If your waitlist rules move someone in, they get that spot. When you mark a machine out for repair, Movena shows the bookings it affects. Your team can choose another spot of the same type, or cancel without a fee if none is free. Movena emails those members.",
        ],
      },
    ],
    safetyNote: "General information only. Follow the manufacturer’s instructions for your equipment, and check the work health and safety rules in your state or territory.",
    sources: [
      {
        label: "Managing the risks of plant in the workplace, model Code of Practice",
        publisher: "Safe Work Australia",
        url: "https://www.safeworkaustralia.gov.au/doc/model-code-practice-managing-risks-plant-workplace",
      },
      {
        label: "The Movena platform",
        publisher: "Movena",
        url: "https://movena.com.au/platform/",
      },
    ],
  },
  {
    slug: "yoga-stillness-and-flexibility",
    category: "Wellbeing",
    title: "Be still, stay flexible: yoga for the years ahead",
    description:
      "How yoga makes room for stillness, why flexibility and balance matter as we get older, how to start later in life, and a few ideas for yoga studios.",
    excerpt:
      "Most of the day asks us to hurry. A yoga class asks for the opposite, and it can help you keep moving well as you get older.",
    published: "2027-01-01",
    publishedLabel: "1 January 2027",
    readingTime: "3 minute read",
    image: "/article-photos/yoga-friends-1600.jpg",
    imageAlt: "Four friends laughing together in a studio, two holding yoga mats",
    imageFit: "cover-top",
    introduction: [
      "Most of the day asks us to hurry. A yoga class asks for the opposite: put the phone away, breathe, and pay attention to one thing at a time.",
      "That quiet is a good reason to go. Looking after how you move as you get older is another.",
    ],
    sections: [
      {
        heading: "Stillness is something you practise",
        paragraphs: [
          "Mindfulness means paying attention to the present moment without judging it. In yoga, that might be the feel of your feet on the mat or the sound of your breath.",
          "Your mind will wander. Noticing that and coming back is the practice.",
          "Research suggests yoga can help with stress and sleep. It isn’t a cure, and it doesn’t replace care from a doctor or psychologist.",
        ],
      },
      {
        heading: "Try two quiet minutes",
        paragraphs: [],
        bullets: [
          "Sit comfortably, on a chair or the floor.",
          "Breathe normally and notice each breath.",
          "When your mind wanders, come back to the next breath.",
          "Stop if it doesn’t feel good. Mindfulness doesn’t suit everyone.",
        ],
      },
      {
        heading: "Why flexibility matters as we get older",
        paragraphs: [
          "Think about putting on your socks, reaching a high shelf or looking over your shoulder when you reverse the car. Each one needs joints that move comfortably.",
          "Gentle stretching and bending can help you move more easily. Healthdirect suggests that older adults stretch twice a week, after a light warm-up.",
        ],
      },
      {
        heading: "Flexibility works best with balance and strength",
        paragraphs: [
          "Stretching alone hasn’t been shown to prevent falls. Exercise that trains balance and everyday movements has: in a large review, it cut the rate of falls by about a quarter.",
          "Yoga can help older adults with balance. Keep some strength work in your week too.",
        ],
      },
      {
        heading: "Starting later in life",
        paragraphs: [],
        bullets: [
          "Choose a beginner or gentle class, and tell the teacher about injuries or balance problems.",
          "Use a chair, wall or blocks whenever they help.",
          "Leave headstands, shoulder stands and forceful breathing out while you’re learning.",
          "Ease off if something hurts.",
        ],
      },
      {
        heading: "For yoga studios: make room for stillness",
        paragraphs: [],
        bullets: [
          "Protect the quiet. Ask for phones away, and leave time between classes so nobody is rushed in or out.",
          "Say who the class is for. “Gentle, chairs available” tells a nervous beginner more than a style name.",
          "Put props out for everyone. Then nobody has to ask for help.",
          "Ask about injuries before class, in private.",
          "Notice who has gone quiet. If a regular stops coming, a friendly message may be all they need.",
        ],
      },
      {
        heading: "Start small",
        paragraphs: [
          "You don’t need to touch your toes to begin. Find a class that feels welcoming, go at your own pace and come back next week.",
        ],
      },
    ],
    safetyNote:
      "General information only, not medical advice. If you’re pregnant, have a health condition, have had a fall or are new to exercise, talk to your doctor before you start.",
    sources: [
      { label: "Mindfulness", publisher: "Healthdirect Australia", url: "https://www.healthdirect.gov.au/mindfulness" },
      {
        label: "Physical activity guidelines for older adults",
        publisher: "Healthdirect Australia",
        url: "https://www.healthdirect.gov.au/physical-activity-guidelines-for-older-adults",
      },
      {
        label: "Yoga: effectiveness and safety",
        publisher: "US National Center for Complementary and Integrative Health",
        url: "https://www.nccih.nih.gov/health/yoga-effectiveness-and-safety",
      },
      {
        label: "Meditation and mindfulness: effectiveness and safety",
        publisher: "US National Center for Complementary and Integrative Health",
        url: "https://www.nccih.nih.gov/health/meditation-and-mindfulness-effectiveness-and-safety",
      },
      {
        label: "Exercise for preventing falls in older people living in the community",
        publisher: "Cochrane",
        url: "https://www.cochrane.org/evidence/CD012424_exercise-preventing-falls-older-people-living-community",
      },
    ],
  },
  {
    slug: "switching-gym-software",
    category: "Buying guide",
    title: "Moving from Mindbody, Glofox or Wodify? Read this before you cancel",
    description:
      "Switching gym software in Australia: what to check in your contract, what to ask your current provider, how saved cards move and how to protect the next payment.",
    excerpt:
      "What you do before you cancel decides how smooth the move is for your members.",
    published: "2027-01-01",
    publishedLabel: "1 January 2027",
    readingTime: "4 minute read",
    image: "/article-photos/front-desk-wide-1600.jpg",
    imageAlt: "A gym team member with a tablet smiling at a member across the front desk",
    imageFit: "cover-top",
    introduction: [
      "You’ve decided to change your gym software. The tempting next step is to cancel the old one and get it over with.",
      "Wait a week. What you do before you cancel decides how smooth the move is for your members.",
    ],
    sections: [
      {
        heading: "Check your agreement first",
        paragraphs: [
          "Find the contract, not the sales email. Look for:",
        ],
        bullets: [
          "How much notice you need to give, and how.",
          "The date it ends, and whether it renews by itself.",
          "Any fee for leaving early.",
          "How long you can still sign in after it ends.",
        ],
        closing: [
          "Then choose your moving date around those answers.",
        ],
      },
      {
        heading: "Ask your current provider these five questions",
        paragraphs: [
          "Put them in writing:",
        ],
        bullets: [
          "Can we download our full member list ourselves?",
          "Does it show each member’s plan, price and next payment date?",
          "Can we download past payments, attendance and signed waivers?",
          "Can our members’ saved cards be moved, and who has to ask?",
          "Is there a fee, and how long does each step take?",
        ],
        closing: [
          "Ask whoever you’re with. The answers can depend on your plan and your contract, so don’t rely on what another gym was told.",
        ],
      },
      {
        heading: "Start with saved payment details",
        paragraphs: [
          "This is the part that catches people out. You can’t download your members’ card numbers. They have to move securely from one payment company to another.",
          "Stripe, for example, can bring in saved cards from a previous payment company. That company has to send them, and Stripe says it can take from a few days to several months. Bank debits may follow different rules, so ask about those separately.",
          "If members will need to enter their details again, tell them early and give them a simple link.",
        ],
      },
      {
        heading: "Protect the next payment",
        paragraphs: [],
        bullets: [
          "List every member’s next payment date before you move.",
          "Agree on the last payment the old system will take and the first one the new system will take.",
          "Turn off the old payments before you turn on the new ones, so nobody is charged twice.",
          "Check the first week’s payments by hand.",
        ],
      },
      {
        heading: "Tell members once, clearly",
        paragraphs: [
          "They only need three things: what’s changing, what they need to do and who to ask. Try this:",
          "“From Monday 1 March, you’ll book classes in a new app. Your membership and price stay the same. Look out for an email with your sign-in link, or ask us at the desk.”",
        ],
      },
      {
        heading: "What moves to Movena",
        paragraphs: [
          "Your members’ names, emails, mobile numbers and locations come in from a CSV file. You see who will be added, and any rows that need fixing, before anything is saved. Nobody gets an email until you send it.",
          "Plans, balances and past history don’t come in with that file. You assign each member’s plan from your own records, and we can work through your export with you. If you’re hoping to move saved cards, talk to us before you set a date.",
        ],
      },
      {
        heading: "Is Movena right for you?",
        paragraphs: [
          "It’s a good fit if you run a gym or studio in Australia, have one location or several, and want memberships, bookings, payments, programs and enquiries in one place.",
          "It may not suit you yet if you need:",
        ],
        bullets: [
          "Payroll built in.",
          "Years of bookings and payments moved across.",
          "A direct connection to QuickBooks or MYOB. Movena connects directly to Xero, and exports files for the other two.",
        ],
      },
      {
        heading: "Before you cancel",
        paragraphs: [],
        bullets: [
          "Your member list is in the new system, and the numbers match.",
          "Every active member has the right plan and price.",
          "Your records are saved somewhere safe.",
          "Your team has run a normal day on the new system.",
        ],
        closing: [
          "Now you can cancel.",
        ],
      },
    ],
    safetyNote:
      "General information only. Check your own contract, and get advice if you’re unsure. Mindbody, Glofox and Wodify are trade marks of their owners. Movena isn’t connected with them.",
    sources: [
      {
        label: "Importing saved payment details",
        publisher: "Stripe",
        url: "https://docs.stripe.com/get-started/data-migrations/pan-import",
      },
      { label: "Frequently asked questions", publisher: "Movena", url: "https://movena.com.au/faq/" },
      { label: "Movena pricing", publisher: "Movena", url: "https://movena.com.au/pricing/" },
    ],
  },
] as const satisfies readonly BlogPost[];

export type BlogSlug = (typeof blogPosts)[number]["slug"];

export function blogPath(slug: string): string {
  return `/blog/${slug}/`;
}

export function blogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}
