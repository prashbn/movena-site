import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { setTimeout as delay } from "node:timers/promises";

const host = "127.0.0.1";
const port = Number(process.env.MOVENA_TEST_PORT ?? 4127);
const origin = `http://${host}:${port}`;
const nextBin = "node_modules/next/dist/bin/next";

const routes = [
  "/",
  "/platform/",
  "/gym-crm/",
  "/multi-location-gym-management/",
  "/members/",
  "/help/",
  "/help/ai-assistants/",
  "/integrations/kisi/",
  "/legal/privacy/",
  "/legal/terms/",
  "/businesses/",
  "/pricing/",
  "/integrations/",
  "/app/",
  "/contact/",
  "/faq/",
  "/blog/",
  "/blog/movement-and-mental-health/",
  "/blog/strength-training-for-everyday-movement/",
  "/blog/how-to-fuel-for-hyrox/",
  "/blog/running-a-24-7-gym-without-reception/",
  "/blog/australian-gym-software-migration-checklist/",
  "/blog/card-becs-payto-for-gym-memberships/",
  "/blog/notice-member-drift-before-cancellation/",
  "/blog/questions-before-choosing-gym-software/",
  "/blog/from-dashboards-to-conversations/",
  "/blog/why-gyms-should-prioritise-a-sales-agent/",
  "/blog/late-cancellation-and-no-show-fees/",
  "/blog/choose-your-spot-reformer-floor-plans/",
  "/blog/yoga-stillness-and-flexibility/",
];

const frozenDocumentMarkers = new Map([
  ["/help/", ["Help &amp; Support", "Last updated: 2 August 2026"]],
  ["/help/ai-assistants/", ["Connect Movena to an AI assistant", "Last updated: 25 December 2026", 'id="claude">Connect Claude', "Claude needs separate approval", "totals without names"]],
  ["/integrations/kisi/", ["Movena + Kisi", "Ending the integration"]],
  ["/legal/privacy/", ["Privacy Policy", "Last updated: 19 October 2026"]],
  ["/legal/terms/", ["Terms of Service", "Last updated: 19 September 2026"]],
]);

const server = spawn(
  process.execPath,
  [nextBin, "start", "--hostname", host, "--port", String(port)],
  {
    cwd: process.cwd(),
    env: { ...process.env, NODE_ENV: "production" },
    stdio: ["ignore", "pipe", "pipe"],
  },
);

let serverOutput = "";
server.stdout.on("data", (chunk) => {
  serverOutput += chunk.toString();
});
server.stderr.on("data", (chunk) => {
  serverOutput += chunk.toString();
});

async function waitForServer() {
  for (let attempt = 0; attempt < 80; attempt += 1) {
    if (server.exitCode !== null) {
      throw new Error(`Next server exited early:\n${serverOutput}`);
    }

    try {
      const response = await fetch(`${origin}/`, { redirect: "manual" });
      if (response.ok) return;
    } catch {
      // The server is still starting.
    }

    await delay(250);
  }

  throw new Error(`Timed out waiting for Next server:\n${serverOutput}`);
}

function canonicalFromHtml(html) {
  const match = html.match(
    /<link[^>]+rel="canonical"[^>]+href="([^"]+)"|<link[^>]+href="([^"]+)"[^>]+rel="canonical"/i,
  );
  return match?.[1] ?? match?.[2] ?? null;
}

function structuredDataFromHtml(html) {
  return [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .map((match) => JSON.parse(match[1]));
}

async function runContract() {
  await waitForServer();

  const homepageResponse = await fetch(`${origin}/`);
  const homepageHtml = await homepageResponse.text();
  assert.match(homepageHtml, /class="site-shell home-page"/);
  assert.match(homepageHtml, /class="nav site-header"/);
  assert.match(homepageHtml, /class="site-footer"/);
  assert.match(homepageHtml, /aria-label="Movena™\. Move for a better you\."/);
  assert.match(homepageHtml, /Movena™ is a trade mark of Movena Holdings Pty Ltd\./);
  assert.match(
    homepageHtml,
    /Move for a better you\./,
  );
  assert.match(homepageHtml, /href="\/contact\/"[^>]*>Book a demo<\/a>/);
  // Check the rendered owner homepage, rather than its preserved legacy source.
  const homepageMain = homepageHtml.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
  assert.ok(homepageMain);
  assert.equal(homepageMain.match(/<h1\b/g)?.length, 1);
  assert.match(homepageMain, /<h1>Run every location from one place\.<\/h1>/);
  assert.ok(homepageMain.includes("One location or many. Five spreadsheets. No idea what&#x27;s working.") || homepageMain.includes("One location or many. Five spreadsheets. No idea what's working."));
  const sectionMarkers = [
    'class="hero"', 'id="connected-business"', 'id="members"', 'id="loop"', 'class="home-community"',
    'id="platform"', 'id="ai-connections"', 'class="home-access"',
    'id="disciplines"', 'id="exercise-demos"', 'id="retention"', 'id="kiosk-leaderboard"', 'id="boundaries"', 'class="home-closing"',
  ];
  let previousSection = -1;
  for (const marker of sectionMarkers) {
    const index = homepageMain.indexOf(marker);
    assert.ok(index > previousSection, `Original homepage section order: ${marker}`);
    previousSection = index;
  }
  for (const marker of [
    "Run every location from one place.", "See every location.", "Know what needs you.",
    "Turn enquiries into members.", "Keep your team on track.",
    "The gym platform that remembers the training.", "Sign-up without the paperwork",
    "Grows with you", "Illustrative workflow · Not a product screen",
    "escalates overdue follow-ups to you", "approve it before anything is sent",
    "Facebook and Instagram lead ads", "Google lead forms", "Kisi hardware at each site",
    "past-due amounts", "Actual product screen · Demonstration data",
    "Your gym.", "A conversation away.", "ChatGPT", "Claude",
    'href="/help/ai-assistants/#chatgpt"', 'href="/help/ai-assistants/#claude"',
    "Access respects your role, permissions and member consent",
    "Listed in Claude’s connector directory", "How many member check-ins are overdue",
    "make-good credit or pack", "Show the workout on a paired TV",
  ]) assert.ok(homepageMain.includes(marker), marker);
  assert.doesNotMatch(homepageMain, /AI-powered|enterprise-grade|payroll|commissions|on autopilot|never lose a lead|staff performance scores|readiness score/i);
  const connectedBusiness = homepageMain.match(/<section id="connected-business"[\s\S]*?<\/section>/)?.[0];
  assert.ok(connectedBusiness, "Business connection visual is present without JavaScript");
  assert.equal(connectedBusiness.match(/class="business-constellation__node"/g)?.length, 24);
  for (const label of ["Memberships", "Payments", "Programs", "Leads", "Team tasks", "Waivers", "Kiosk check-in", "Retail", "Accounting exports", "Attendance follow-ups", "Financial reports", "Multiple locations", "Door access (add-on)"]) assert.ok(connectedBusiness.includes(label), label);
  assert.match(connectedBusiness, /ChatGPT (?:&amp;|&) Claude/);
  const enquiryStory = homepageMain.match(/<section id="enquiries"[\s\S]*?<\/section>/)?.[0];
  assert.ok(enquiryStory, "Homepage enquiry story is server rendered");
  for (const marker of [
    'data-port="prospect"', 'data-from="prospect" data-to="route"', "Instagram and Messenger are coming soon.",
    "Agentic workflows for leads", "From first message to booked consultation.",
    "Movena Intelligence", "Your gym’s knowledge", "Drafting a reply", "Approved by Coach Alex",
    "How long is a first visit?", "Thu at 4:00 pm", "Reply YES to book.", "Consultation booked",
    'class="visually-hidden"', 'aria-controls="lead-flow"', 'aria-label="Journey timeline"', 'href="/gym-crm/"',
  ]) assert.ok(enquiryStory.includes(marker), marker);
  assert.deepEqual([...enquiryStory.matchAll(/class="entry route-(\w+)"/g)].map(match => match[1]),
    ["sms", "wa", "instagram", "messenger", "form"]);
  assert.equal(enquiryStory.match(/class="lit-cell"/g)?.length, 7);
  assert.equal(enquiryStory.match(/class="unit lit /g)?.length, 5);
  assert.doesNotMatch(enquiryStory, /<video|<canvas|<img|\b(?:AI|agent|bot|assistant|artificial intelligence)\b/i);
  assert.equal(homepageMain.match(/id="enquiries"/g)?.length, 1);
  assert.doesNotMatch(homepageMain, /id="workflow-studio"|class="lead-window"/);
  assert.ok(homepageMain.indexOf('id="enquiries"') > homepageMain.indexOf('id="platform"'));
  assert.ok(homepageMain.indexOf('id="enquiries"') < homepageMain.indexOf('id="ai-connections"'));
  const discovery = homepageMain.match(/<section id="platform"[\s\S]*?<\/section>/)?.[0];
  assert.ok(discovery);
  assert.equal(discovery.match(/role="tab"/g)?.length, 4);
  assert.equal(discovery.match(/role="tabpanel"/g)?.length, 4);
  assert.equal(discovery.match(/aria-selected="true"/g)?.length, 1);
  assert.equal(discovery.match(/hidden="" inert=""/g)?.length, 3);
  assert.equal(homepageMain.match(/class="home-loop-journey__step mono"/g)?.length, 3);
  assert.equal(homepageMain.match(/class="home-app-showcase__screen /g)?.length, 2);
  assert.equal(homepageMain.match(/class="ai-connection"/g)?.length, 2);
  assert.equal(homepageMain.match(/class="chip-d"/g)?.length, 18);
  assert.ok(homepageMain.includes('href="/legal/privacy/"'));
  assert.doesNotMatch(homepageMain, /owner-section|owner-proof|owner-task-board|owner-location-switcher/);
  for (const path of [
    "/product-screenshots/movena-financials.png", "/product-screenshots/movena-program-builder.png",
    "/members-screens/1.8.0/workout-dark.png", "/members-screens/1.8.0/home.png", "/members-screens/1.8.0/progress-dark.png",
    "/home-yoga/group-1600.jpg", "/home-pilates/class-1600.jpg", "/home-closing/member-1800.jpg",
    "/integration-logos/openai-blossom.svg", "/integration-logos/anthropic-symbol.svg",
    "/assets/badges/retention-milestone-005.png", "/assets/badges/retention-challenge-winner.png",
  ]) {
    assert.ok(homepageMain.includes(path), path);
    const asset = await fetch(`${origin}${path}`);
    assert.equal(asset.status, 200, path);
    assert.match(asset.headers.get("content-type") ?? "", /^image\//);
    await asset.arrayBuffer();
  }

  const preserved = await (await fetch(`${origin}/review/home-before/`)).text();
  assert.match(preserved, /<meta name="robots" content="noindex, nofollow"/);
  assert.match(preserved, /<h1>The gym platform that remembers the training\.<\/h1>/);
  assert.ok(preserved.includes("An app worth opening."));
  assert.ok(preserved.includes("Coaches and members record it."));
  assert.ok(preserved.includes("ChatGPT"));

  const contactHtml = await (await fetch(`${origin}/contact/`)).text();
  for (const email of ["sales@movena.com.au", "info@movena.com.au", "support@movena.com.au"]) {
    assert.ok(contactHtml.includes(`href="mailto:${email}"`), `Contact page links to ${email}`);
  }
  for (const path of ["/legal/privacy/", "/legal/terms/", "/help/", "/help/ai-assistants/"]) {
    const html = await (await fetch(`${origin}${path}`)).text();
    const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? "";
    assert.ok(main.includes('href="mailto:privacy@movena.com.au"'), `${path} has a privacy contact`);
    if (path !== "/help/ai-assistants/") {
      assert.ok(main.includes('href="mailto:info@movena.com.au"'), `${path} retains general legal contact`);
      assert.ok(main.includes('href="mailto:support@movena.com.au"'), `${path} retains support contact`);
    }
    assert.doesNotMatch(main, /prashan@movena\.com\.au/);
  }
  for (const marker of [
    "Tell us about your gym.",
    "Start the conversation.",
    'name="businessName"',
    'name="workEmail"',
    'name="locations"',
    'name="interest"',
    "Privacy Policy",
  ]) {
    assert.match(
      contactHtml,
      new RegExp(marker.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")),
    );
  }

  const contactApiWithoutSlash = await fetch(`${origin}/api/contact`, {
    redirect: "manual",
  });
  assert.equal(contactApiWithoutSlash.status, 308);

  const contactGet = await fetch(`${origin}/api/contact/`, {
    redirect: "manual",
  });
  assert.equal(contactGet.status, 405);

  const contactHeaders = {
    "content-type": "application/json",
    origin,
  };
  const invalidContact = await fetch(`${origin}/api/contact/`, {
    method: "POST",
    headers: contactHeaders,
    body: "{}",
  });
  assert.equal(invalidContact.status, 422);
  const invalidContactBody = await invalidContact.json();
  assert.equal(invalidContactBody.ok, false);
  assert.ok(invalidContactBody.fieldErrors.workEmail);

  const honeypotContact = await fetch(`${origin}/api/contact/`, {
    method: "POST",
    headers: contactHeaders,
    body: JSON.stringify({ website: "https://spam.example" }),
  });
  assert.equal(honeypotContact.status, 200);
  assert.equal((await honeypotContact.json()).ok, true);

  const crossOriginContact = await fetch(`${origin}/api/contact/`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      origin: "https://attacker.example",
    },
    body: "{}",
  });
  assert.equal(crossOriginContact.status, 403);

  const primaryNavigation = homepageHtml.match(
    /<nav class="site-navigation" aria-label="Primary">([\s\S]*?)<\/nav>/,
  )?.[1];
  assert.ok(primaryNavigation, "homepage should render the shared navigation");
  for (const href of [
    "/platform/",
    "/businesses/",
    "/pricing/",
    "/integrations/",
    "/blog/",
    "/members/",
    "/app/",
    "/help/",
  ]) {
    assert.match(primaryNavigation, new RegExp(`href="${href}"`));
  }
  assert.match(
    homepageHtml,
    /href="https:\/\/app\.movena\.com\.au\/sign-in"[^>]*>Sign in<\/a>/,
  );

  const memberAppHtml = await (await fetch(`${origin}/app/`)).text();
  for (const marker of [
    "Download Movena.",
    "Native apps for iPhone and Android.",
    "https://apps.apple.com/au/app/movena/id6770032378",
    "https://play.google.com/store/apps/details?id=au.com.movena.member&amp;pli=1",
    "/assets/app/movena-app-page-qr.png",
    "/assets/members/movena-member-book.png",
    "/assets/members/movena-member-home.png",
    "/assets/members/movena-member-movements.png",
  ]) {
    assert.match(
      memberAppHtml,
      new RegExp(marker.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")),
    );
  }

  const membersHtml = await (await fetch(`${origin}/members/`)).text();
  const membersMain = membersHtml.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
  assert.ok(membersMain);
  assert.equal(membersMain.match(/class="member-screen /g)?.length, 9);
  assert.equal(membersMain.match(/class="member-screen-stack"/g)?.length, 2);
  assert.match(membersMain, /id="members-hangout-heading"/);
  assert.match(membersMain, /id="members-shop-heading"/);
  for (const screen of ["home", "home-dark", "book", "workout-dark", "progress", "progress-dark", "hangout-whats-on", "hangout-know-how", "shop-dark"]) {
    const path = `/members-screens/1.8.0/${screen}.png`;
    assert.ok(membersMain.includes(path));
    const response = await fetch(`${origin}${path}`);
    assert.equal(response.status, 200, path);
    assert.match(response.headers.get("content-type") ?? "", /image\/png/, path);
  }
  assert.doesNotMatch(memberAppHtml, /\/members-screens\/1\.8\.0\//);
  assert.match(membersMain, /Look back\.<br\s*\/?>See what’s changed\./);
  assert.doesNotMatch(membersHtml, /training-(560|1000)\.jpg/);
  for (const size of [560, 1000]) {
    const path = `/members-photos/phone-progress-${size}.jpg`;
    assert.ok(membersHtml.includes(path));
    const image = await fetch(`${origin}${path}`);
    assert.equal(image.status, 200, path);
    assert.match(image.headers.get("content-type") ?? "", /image\/jpeg/, path);
  }
  for (const marker of [
    "Available for iPhone and Android.",
    "https://apps.apple.com/au/app/movena/id6770032378",
    "https://play.google.com/store/apps/details?id=au.com.movena.member&amp;pli=1",
    "For gym owners",
    "Bring this experience to your gym.",
    'href="/businesses/"',
  ]) {
    assert.match(
      membersHtml,
      new RegExp(marker.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")),
    );
  }

  const platformHtml = await (await fetch(`${origin}/platform/`)).text();
  // Check the actual prerendered documents: the product description must be
  // readable without JavaScript, use production IDs and preserve claim limits.
  for (const html of [homepageHtml, platformHtml]) {
    assert.match(html, /Gym CRM and management software/);
    const entities = structuredDataFromHtml(html);
    const software = entities.find((entity) => entity["@type"] === "WebApplication");
    const organization = entities.find((entity) => entity["@type"] === "Organization");
    assert.ok(software);
    assert.ok(organization);
    assert.equal(software["@id"], "https://movena.com.au/#software");
    assert.equal(software.publisher["@id"], organization["@id"]);
    assert.equal(software.applicationCategory, "BusinessApplication");
    assert.match(software.featureList.join(" "), /Agentic workflows for leads/);
    assert.match(software.featureList.join(" "), /reviewed and approved before sending/);
    assert.match(software.featureList.join(" "), /Read-only.*ChatGPT and Claude/);
    assert.ok(!("aggregateRating" in software || "review" in software || "offers" in software));
  }
  assert.ok(structuredDataFromHtml(homepageHtml).some((entity) => entity["@type"] === "WebSite"));
  assert.match(platformHtml, /<h3>Gym CRM and lead management<\/h3>/);
  assert.match(platformHtml, /Movena’s agentic workflows for gym leads/);
  for (const path of ["/gym-crm/", "/multi-location-gym-management/"]) {
    const html = await (await fetch(`${origin}${path}`)).text();
    const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
    assert.ok(main, path);
    assert.equal(main.match(/<h1\b/g)?.length, 1, `${path} has one H1`);
    assert.match(html, /site-shell marketing-page platform-page feature-page/);
    assert.match(html, /href="\/gym-crm\/"/);
    assert.match(html, /href="\/multi-location-gym-management\/"/);
    assert.match(main, /Illustrative workflow · Not a product screenshot/);
    const questionCount = path === "/gym-crm/" ? 8 : 6;
    assert.equal(main.match(/<details\b/g)?.length, questionCount);
    const data = structuredDataFromHtml(html);
    const graph = data.find(entity => entity["@graph"])?.["@graph"];
    assert.ok(graph, `${path} structured data`);
    const faq = graph.find(entity => entity["@type"] === "FAQPage");
    assert.equal(faq.mainEntity.length, questionCount);
    for (const question of faq.mainEntity) {
      assert.ok(main.includes(question.name), `${path} FAQ question is in the document`);
      assert.ok(main.includes(question.acceptedAnswer.text), `${path} FAQ answer is in the document`);
    }
    const breadcrumb = graph.find(entity => entity["@type"] === "BreadcrumbList");
    assert.equal(breadcrumb.itemListElement.at(-1).item, `https://movena.com.au${path}`);
    assert.ok(data.some(entity => entity["@id"] === "https://movena.com.au/#software"));
    assert.doesNotMatch(main, /payroll|commissions|performance scores|emails sent automatically|on autopilot|never lose a lead|enterprise-grade|white-label|SSO|legally binding/i);
    if (path === "/gym-crm/") {
      assert.match(main, /<h2 id="crm-follow-up-heading">Agentic workflows for gym leads[.]<\/h2>/);
      assert.ok(faq.mainEntity.some(item => item.name === "What is an agentic workflow for leads?"));
      assert.match(main, /approve it before anything is sent/);
      assert.match(main, /Facebook and Instagram lead ads/);
      assert.match(main, /Google lead forms/);
      assert.match(main, /escalates to you/);
      assert.match(main, /href="\/legal\/privacy\/"/);
    } else {
      assert.match(main, /Location allowances and reporting capabilities depend on your plan/);
      assert.match(main, /Kisi door access is an optional add-on/);
      assert.match(main, /Each site needs Kisi hardware/);
      assert.match(main, /Actual product screen · Demonstration data/);
      assert.match(main, /bookings against capacity, attendance and cancellations/);
    }
  }
  for (const marker of [
    "Offer card, BECS direct debit or PayTo",
    "Accounting exports",
    "Member status", "Recurring bookings", "day or week calendar", "Make-goods",
    "The import skips plans and balances", "when a re-test is due",
    "Tick each set", "control the timer from the session or the TV remote", "extra permission is off by default",
    "Let members browse and pay in the Movena app, then collect their purchase at the gym",
    "The numbers behind your next decision.",
    "/product-screenshots/movena-financials.png",
    "/product-screenshots/movena-program-builder.png",
    "/product-screenshots/movena-exercise-library.png",
    "Product screens shown with demonstration data.",
    "See Movena in action",
  ]) {
    assert.match(
      platformHtml,
      new RegExp(marker.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")),
    );
  }
  assert.doesNotMatch(platformHtml, /Closed beta|available exercise videos|play silently beside the timer/i);
  const demos = platformHtml.match(/<section class="platform-proof__demos"[\s\S]*?<\/section>/)?.[0];
  assert.ok(demos);
  assert.equal(homepageMain.match(/id="exercise-demos"/g)?.length, 1);
  assert.ok(homepageMain.includes(demos), "Home and Platform share the exercise gallery");
  assert.doesNotMatch(preserved, /id="(?:exercise-demos|kiosk-leaderboard)"/);
  const kiosk = homepageMain.match(/<aside class="kiosk-board"[\s\S]*?<\/aside>/)?.[0];
  assert.ok(kiosk);
  assert.match(kiosk, /This month · Sample data/);
  assert.match(kiosk, /Pause leaderboard scrolling/);
  assert.equal(kiosk.match(/<li>/g)?.length, 11);
  assert.doesNotMatch(kiosk, /<img|<picture/);
  assert.doesNotMatch(demos, /\b[0-9][0-9,]*\s+(?:exercises|(?:short )?(?:demo )?videos)\b/i);
  assert.match(demos, /Exercise demos<\/span>/);
  assert.match(demos, /See it before you lift it\./);
  assert.ok(demos.includes("Our curated library includes hundreds of short demo videos for gym training, yoga and Pilates. Members see the demo and a clear start picture right inside their workout in the Movena app. We’re adding new videos as we refresh the exercise catalogue."));
  assert.match(demos, /width="2400" height="1200" loading="lazy" decoding="async"/);
  assert.match(demos, /alt="A grid of 32 exercise demo start pictures from the Movena app, including rowing, a sled push, reformer Pilates, mat Pilates and yoga poses\."/);
  for (const suffix of [".webp", "-1200x600.webp", ".jpg"]) {
    const path = `/product-screenshots/movena-exercise-demo-library${suffix}`;
    assert.ok(demos.includes(path));
    const image = await fetch(origin + path);
    assert.equal(image.status, 200);
    assert.equal(image.headers.get("content-type"), suffix === ".jpg" ? "image/jpeg" : "image/webp");
    await image.arrayBuffer();
  }

  const businessesHtml = await (await fetch(`${origin}/businesses/`)).text();
  assert.doesNotMatch(businessesHtml, /show exercise demos where available/);
  for (const marker of [
    "Built for how your business trains.",
    "Functional fitness",
    "Strength and conditioning",
    "Pilates and yoga",
    "Boxing and martial arts",
    "Personal training",
    "24/7 and unstaffed gyms",
    "Multi-discipline gyms",
    "class workout on a paired TV", "preview four weeks of PT", "due for a re-test",
    "Eighteen disciplines. Already set up.",
    "Show us how your business runs.",
  ]) {
    assert.match(
      businessesHtml,
      new RegExp(marker.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")),
    );
  }

  const pricingHtml = await (await fetch(`${origin}/pricing/`)).text();
  for (const marker of [
    'pricing-card__amount">A$141.90<',
    'pricing-card__amount">A$383.90<',
    'pricing-card__term">/ month incl. GST<',
    "A$141.90/mo incl. GST",
    "A$383.90/mo incl. GST",
    "Unlimited members. Unlimited team. Choose by locations and capabilities—not by member count or seats.",
    "Card, BECS direct debit and PayTo",
    "Your own Stripe account",
    "Connect Xero directly. Export for Xero, QuickBooks or MYOB. QuickBooks and MYOB are export-only.",
    "Unlimited members",
    "Unlimited owners, managers, staff &amp; coaches",
    "Access control integration",
    "Branded member app",
    "Hands over to your team when a person is needed",
    "The lead workflow, the sales agent that replies to enquiries for you, isn’t included in a plan.",
    "Lead workflow (sales agent)",
    "Optional add-on",
    "Hardware, installation and Kisi subscriptions are purchased separately",
    "Plus a 0.30% platform administration fee, including GST, on applicable Movena-processed payments.",
    'id="compare"',
    "Package comparison",
    "Native Retail / Shop",
    "Advanced analytics",
    "Organisation-wide insights",
  ]) {
    assert.match(pricingHtml, new RegExp(marker.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  }
  assert.doesNotMatch(pricingHtml, /Up to 150|Up to 500|per (?:user|seat)/i);
  assert.doesNotMatch(pricingHtml, /Optional usage-based|A\$(?:49|135)\b|\+ GST|plus GST/i);

  const integrationsHtml = await (await fetch(`${origin}/integrations/`)).text();
  for (const marker of [
    "From the first enquiry to the gym floor.",
    "A conversation away.",
    "Both assistants give read-only answers.",
    "Lead and check-in reports leave out names.",
    "Xero",
    "Connect directly to Xero, with exports also available.",
    "QuickBooks®",
    "Export CSV statements for QuickBooks. No direct connection.",
    "MYOB",
    "Export OFX statements for MYOB. No direct connection.",
    "Facebook",
    "New Facebook leads arrive in Movena automatically.",
    "Google",
    "Bring Google marketing leads into Movena.",
    "Kisi",
    "Access control integration, listed in Kisi’s marketplace.",
    "https://www.getkisi.com/integrations/movena",
    "https://docs.kisi.io/marketplace/fitness/movena/",
    "Apple Health",
    "Member-controlled workout and health data from iPhone.",
    "Health Connect",
    "Member-controlled health and fitness data from Android.",
    "Stripe",
    "Take payments for memberships, bookings and gym purchases.",
    "Claude by Anthropic",
    "Listed in Claude’s connector directory",
    "Ask about bookings, lead stages and overdue member check-ins at approved locations.",
    'href="/help/ai-assistants/#claude"',
    "https://www.facebook.com/profile.php?id=61594035146486",
    "https://www.instagram.com/movena_au/",
    "https://www.linkedin.com/company/movena-au/",
  ]) {
    assert.match(integrationsHtml, new RegExp(marker.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  }
  assert.doesNotMatch(
    integrationsHtml,
    /Siri|Gemini|Apple Intelligence|App Intents|HealthKit|GymMaster|Mindbody|Hapana/i,
  );

  for (const logo of [
    "quickbooks-logo.png",
    "google-g-logo.png",
    "apple-health-badge.svg",
    "stripe-logo.svg",
    "openai-blossom.svg",
    "anthropic-symbol.svg",
  ]) {
    assert.ok(integrationsHtml.includes(`/integration-logos/${logo}`), logo);
    const response = await fetch(`${origin}/integration-logos/${logo}`);
    assert.equal(response.status, 200, logo);
    assert.match(response.headers.get("content-type") ?? "", /image\//, logo);
    assert.ok((await response.arrayBuffer()).byteLength > 0, logo);
  }
  assert.doesNotMatch(integrationsHtml, /myob-logo\.png/);
  assert.equal((await fetch(`${origin}/integration-logos/myob-logo.png`)).status, 404);

  const faqHtml = await (await fetch(`${origin}/faq/`)).text();
  for (const marker of [
    "Questions, answered.",
    "Plans and balances aren’t imported", "send welcome emails when you’re ready",
    "Assessment results stay out of the member app and connected assistants",
    "Do we have to sign a lock-in contract?",
    "30 days’ notice",
    "Payments settle into your own Stripe account",
    "Kisi subscription directly from Kisi",
    "Can Movena support a 24/7 gym with no reception?",
    "time-bounded access from an eligible booking",
    "complete unstaffed-gym security and operating plan",
    "hosted in Sydney, Australia",
  ]) {
    assert.match(faqHtml, new RegExp(marker.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  }
  assert.match(faqHtml, /FAQPage/);

  const buyingGuideHtml = await (await fetch(`${origin}/blog/questions-before-choosing-gym-software/`)).text();
  assert.match(buyingGuideHtml, /Choose a gym CRM before opening day/);
  assert.match(buyingGuideHtml, /opening a gym in Sydney or elsewhere in Australia/);
  assert.match(buyingGuideHtml.replace(/<!--[\s\S]*?-->/g, ""), /Updated 20 October 2026/);
  const buyingGuideArticle = structuredDataFromHtml(buyingGuideHtml).find((entity) => entity["@type"] === "Article");
  assert.equal(buyingGuideArticle?.datePublished, "2026-09-02");
  assert.equal(buyingGuideArticle?.dateModified, "2026-10-20");

  const blogHtml = await (await fetch(`${origin}/blog/`)).text();
  for (const marker of [
    "Useful notes for people who run gyms, and train in them.",
    "Movement and mental health: a practical, pressure-free guide",
    "Strength training for everyday movement",
    "How to fuel for HYROX training and race day",
    "Running a 24/7 gym without a reception desk",
    "An Australian gym-software migration checklist",
    "Card, BECS and PayTo for gym memberships",
    "Notice member drift before cancellation",
    "What to ask before choosing gym software",
    "Useful before searchable.",
  ]) {
    assert.match(blogHtml, new RegExp(marker.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  }

  const mentalHealthArticle = await (
    await fetch(`${origin}/blog/movement-and-mental-health/`)
  ).text();
  assert.match(mentalHealthArticle, /Movement is support, not a replacement for care/);
  assert.match(mentalHealthArticle, /Lifeline is available on 13 11 14/);
  assert.match(mentalHealthArticle, /Healthdirect Australia/);

  const strengthArticle = await (
    await fetch(`${origin}/blog/strength-training-for-everyday-movement/`)
  ).text();
  assert.match(strengthArticle, /Train patterns, not just body parts/);
  assert.match(strengthArticle, /This is not an individual exercise prescription/);

  const hyroxArticle = await (
    await fetch(`${origin}/blog/how-to-fuel-for-hyrox/`)
  ).text();
  assert.match(hyroxArticle, /Race morning: familiar beats clever/);
  assert.match(hyroxArticle, /Accredited Sports Dietitian/);
  assert.match(hyroxArticle, /Australian Institute of Sport/);

  const accessArticle = await (
    await fetch(`${origin}/blog/running-a-24-7-gym-without-reception/`)
  ).text();
  assert.match(accessArticle, /Keep the door system authoritative/);
  assert.match(accessArticle, /Kisi Marketplace/);

  const paymentArticle = await (
    await fetch(`${origin}/blog/card-becs-payto-for-gym-memberships/`)
  ).text();
  assert.match(paymentArticle, /BECS direct debit/);
  assert.match(paymentArticle, /Stripe Documentation/);

  const productComparison = await fetch(`${origin}/product-comparison/`, {
    redirect: "manual",
  });
  assert.equal(productComparison.status, 308);
  const productComparisonDestination = new URL(
    productComparison.headers.get("location"),
    origin,
  );
  assert.equal(productComparisonDestination.pathname, "/pricing/");
  assert.equal(productComparisonDestination.hash, "#compare");

  const productComparisonWithoutSlash = await fetch(
    `${origin}/product-comparison`,
    { redirect: "manual" },
  );
  assert.equal(productComparisonWithoutSlash.status, 308);
  assert.equal(
    new URL(productComparisonWithoutSlash.headers.get("location"), origin)
      .pathname,
    "/product-comparison/",
  );

  for (const route of routes) {
    const response = await fetch(`${origin}${route}`, { redirect: "manual" });
    assert.equal(response.status, 200, `${route} should return 200`);

    const html = await response.text();
    assert.equal(
      canonicalFromHtml(html),
      `https://movena.com.au${route}`,
      `${route} canonical`,
    );

    if (["/", "/integrations/", "/help/ai-assistants/"].includes(route)) {
      assert.doesNotMatch(html, /listing (?:is )?in review|enabled in production|Add custom connector|api\/mcp/i);
    }
    for (const marker of frozenDocumentMarkers.get(route) ?? []) {
      assert.match(
        html,
        new RegExp(marker.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")),
        `${route} should render frozen content marker ${marker}`,
      );
    }
  }

  for (const route of routes.filter((path) => path !== "/")) {
    const nonSlash = route.slice(0, -1);
    const response = await fetch(`${origin}${nonSlash}`, {
      redirect: "manual",
    });

    assert.equal(response.status, 308, `${nonSlash} should permanently redirect`);
    assert.equal(
      new URL(response.headers.get("location"), origin).pathname,
      route,
      `${nonSlash} redirect destination`,
    );
  }

  const missing = await fetch(`${origin}/definitely-not-a-route/`, {
    redirect: "manual",
  });
  assert.equal(missing.status, 404);
  const missingHtml = await missing.text();
  assert.match(missingHtml, /That page is not here\./);
  assert.doesNotMatch(missingHtml, /class="site-shell home-page"/);

  const allInternalLinks = new Set();
  for (const route of routes) {
    const html = await (await fetch(`${origin}${route}`)).text();
    for (const match of html.matchAll(/href="(\/[^"]*)"/g)) {
      const href = match[1];
      if (href.startsWith("/_next/")) continue;
      allInternalLinks.add(href);
    }
  }

  for (const href of allInternalLinks) {
    const destination = new URL(href, origin);
    destination.hash = "";
    const response = await fetch(destination, { redirect: "manual" });
    assert.ok(
      response.status >= 200 && response.status < 400,
      `${href} returned ${response.status}`,
    );
  }

  const robots = await fetch(`${origin}/robots.txt`);
  assert.equal(robots.status, 200);
  const robotsText = await robots.text();
  assert.match(robotsText, /Content-Signal: search=yes,ai-train=no,use=reference/);
  assert.match(robotsText, /Sitemap: https:\/\/movena\.com\.au\/sitemap\.xml/);
  assert.match(robotsText, /User-agent: OAI-SearchBot\s+Allow: \/(?:\s|$)/);
  assert.match(robotsText, /User-agent: GPTBot\s+Disallow: \/(?:\s|$)/);
  assert.match(robotsText, /User-agent: \*\s+Content-Signal: search=yes,ai-train=no,use=reference\s+Allow: \/(?:\s|$)/);

  const sitemap = await fetch(`${origin}/sitemap.xml`);
  assert.equal(sitemap.status, 200);
  const sitemapXml = await sitemap.text();
  for (const route of routes) {
    assert.match(sitemapXml, new RegExp(`https://movena\\.com\\.au${route}`));
  }
  assert.doesNotMatch(sitemapXml, /product-comparison|\/review\//);
  assert.match(sitemapXml, /questions-before-choosing-gym-software\/<\/loc>\s*<lastmod>2026-10-20<\/lastmod>/);

  process.stdout.write(
    `HTTP contract passed: ${routes.length} routes, ${routes.length - 1} redirects, 404, ${allInternalLinks.size} internal links, robots and sitemap.\n`,
  );
}

try {
  await runContract();
} finally {
  if (server.exitCode === null) {
    server.kill("SIGTERM");
    await Promise.race([
      new Promise((resolve) => server.once("exit", resolve)),
      delay(5_000),
    ]);
    // Next can wait indefinitely for keep-alive connections during shutdown.
    // Only terminate the temporary test child we started, never another server.
    if (server.exitCode === null && server.signalCode === null) {
      const exited = new Promise((resolve) => server.once("exit", resolve));
      server.kill("SIGKILL");
      await exited;
    }
  }
}
