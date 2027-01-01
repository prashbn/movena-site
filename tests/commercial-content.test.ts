import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

import {
  leadWorkflowNotIncluded,
  movenaPackages,
  optionalAddOns,
  packageComparisonRows,
  platformAdministrationFee,
} from "../lib/commercial.ts";
import { publicIntegrations } from "../lib/integrations.ts";
import { siteConfig } from "../lib/site-config.ts";

const expectedComparisonRows = [
  ["Price", "A$141.90/mo incl. GST", "A$383.90/mo incl. GST", "Custom"],
  ["Locations", "1", "Up to 3", "Custom"],
  ["Members", "Unlimited", "Unlimited", "Unlimited"],
  ["Owners, managers, staff & coaches", "Unlimited", "Unlimited", "Unlimited"],
  ["Membership & billing", "Included", "Included", "Included"],
  ["Timetable & bookings", "Included", "Included", "Included"],
  ["Member app", "Included", "Included", "Included"],
  ["Programming", "Included", "Included", "Included"],
  ["Messaging", "Included", "Included", "Included"],
  ["Lead workflow (sales agent)", "Optional add-on", "Optional add-on", "Optional add-on"],
  ["Check-in & waivers", "Included", "Included", "Included"],
  ["Reporting", "Included", "Included", "Included"],
  ["Native Retail / Shop", "Included", "Included", "Included"],
  ["Multi-location management", "Not included", "Included", "Included"],
  ["Enterprise onboarding/support", "Not included", "Not included", "Tailored"],
  ["Advanced analytics and cohort analysis", "Not included", "Not included", "Coming soon"],
] as const;

test("locked package prices and comparison allocation remain exact", () => {
  assert.deepEqual(
    movenaPackages.map(({ name, price }) => [name, price]),
    [
      ["Movena One", "A$141.90 / month incl. GST"],
      ["Movena Collective", "A$383.90 / month incl. GST"],
      ["Movena Enterprise", "Custom"],
    ],
  );
  assert.deepEqual(packageComparisonRows, expectedComparisonRows);

  const [one, collective, enterprise] = movenaPackages;
  assert.match(one.highlights.join(" "), /Unlimited members/);
  assert.match(one.highlights.join(" "), /Unlimited owners, managers, staff & coaches/);
  assert.match(one.highlights.join(" "), /Native Retail \/ Shop/);
  assert.match(collective.highlights.join(" "), /Unlimited members and team users/);
  assert.match(collective.highlights.join(" "), /Native Retail \/ Shop/);
  assert.match(
    enterprise.highlights.join(" "),
    /Advanced analytics and cohort analysis, coming soon/,
  );
  assert.match(enterprise.highlights.join(" "), /Unlimited members and team users/);

  const commercialModel = JSON.stringify({
    movenaPackages,
    optionalAddOns,
    packageComparisonRows,
  });
  assert.doesNotMatch(commercialModel, /unlimited locations/i);
  assert.match(commercialModel, /unlimited members/i);
  assert.doesNotMatch(commercialModel, /Up to \d+ members|per (?:user|seat)|member cap/i);
  assert.doesNotMatch(commercialModel, /Shopify/i);
});

test("pricing is explicitly free of member and team-user caps", () => {
  const pricingPage = readFileSync("app/pricing/page.tsx", "utf8");
  const publicPricingSources = [
    pricingPage,
    readFileSync("components/commercial-pricing.tsx", "utf8"),
    readFileSync("lib/commercial.ts", "utf8"),
    readFileSync("lib/routes.ts", "utf8"),
  ].join("\n");

  assert.match(pricingPage, /Unlimited members\. Unlimited team\./);
  assert.match(pricingPage, /not by member count or seats/);
  assert.doesNotMatch(
    publicPricingSources,
    /Up to \d[\d,]* (?:active )?members|Custom member scale|per member|member cap/i,
  );
  assert.deepEqual(
    packageComparisonRows.find(([capability]) => capability === "Members"),
    ["Members", "Unlimited", "Unlimited", "Unlimited"],
  );
  assert.deepEqual(
    packageComparisonRows.find(([capability]) => capability.includes("staff")),
    [
      "Owners, managers, staff & coaches",
      "Unlimited",
      "Unlimited",
      "Unlimited",
    ],
  );
});

test("public add-ons contain only capabilities available to order", () => {
  assert.deepEqual(optionalAddOns.map(({ name }) => name), [
    "Lead workflow", "Branded member app", "Access control integration",
  ]);
  const addOns = JSON.stringify(optionalAddOns);
  assert.match(addOns, /Hands over to your team when a person is needed/);
  // How Movena credits are used is not told on public pages.
  assert.doesNotMatch(addOns, /credits?\b/i);
  assert.match(addOns, /purchased separately/);
  // The page says plainly that the sales agent is not in a plan.
  assert.match(leadWorkflowNotIncluded, /isn’t included in a plan/);
  assert.doesNotMatch(leadWorkflowNotIncluded, /A\$|credits?\b|\bAI\b/i);
  // Add-on prices are quoted, not published. Plan prices stay on the page.
  assert.doesNotMatch(addOns, /A\$|\bAI\b/);
  assert.equal(
    platformAdministrationFee,
    "Plus a 0.30% platform administration fee, including GST, on applicable Movena-processed payments.",
  );
});

test("business sign-in is an external link with no marketing auth route", () => {
  assert.equal(
    siteConfig.businessSignInUrl,
    "https://app.movena.com.au/sign-in",
  );
  assert.equal(existsSync("app/sign-in"), false);
  assert.equal(existsSync("app/login"), false);

  const header = readFileSync("components/site-header.tsx", "utf8");
  assert.match(header, /businessSignInUrl/);
  assert.doesNotMatch(header, /fetch\s*\(/);
});

test("FAQ is published while deferred download aliases remain absent", () => {
  assert.equal(existsSync("app/faq/page.tsx"), true);
  assert.equal(existsSync("app/businesses/page.tsx"), true);
  assert.equal(existsSync("app/download"), false);
  assert.equal(existsSync("app/app-download"), false);
});

test("desktop and mobile commercial navigation retain accessible controls", () => {
  const header = readFileSync("components/site-header.tsx", "utf8");
  const shellCss = readFileSync("styles/premium-shell.css", "utf8");
  const commercialCss = readFileSync("styles/commercial.css", "utf8");

  for (const label of [
    "For businesses",
    "For members",
    "Member experience",
    "Download the app",
    "Platform",
    "Who it’s for",
    "Pricing",
    "Integrations",
    "FAQ",
    "Blog",
    "Help",
    "Sign in",
    "Talk to Movena",
  ]) {
    assert.match(header, new RegExp(label));
  }

  assert.match(header, /aria-expanded=/);
  assert.match(header, /aria-controls=/);
  assert.match(header, /event\.key !== "Escape"/);
  assert.match(shellCss, /@media \(max-width: 840px\)/);
  assert.match(commercialCss, /@media \(max-width: 760px\)/);
  assert.match(commercialCss, /@media \(max-width: 520px\)/);
  assert.match(commercialCss, /data-plan/);
  assert.doesNotMatch(header, /Product comparison/);
});

test("pricing owns the single package comparison and the legacy route is retired", () => {
  const pricingPage = readFileSync("app/pricing/page.tsx", "utf8");

  assert.match(pricingPage, /<PackageCards \/>/);
  assert.match(pricingPage, /<PaymentOperations \/>/);
  assert.match(pricingPage, /<PlatformFee \/>/);
  assert.match(pricingPage, /<PackageComparison \/>/);
  assert.match(pricingPage, /<OptionalAddOns \/>/);
  assert.match(pricingPage, /<CommercialCta \/>/);
  const pricingFlow = [
    "<PaymentOperations />",
    "<PackageCards />",
    "<PlatformFee />",
    "<PackageComparison />",
    "<OptionalAddOns />",
    "<CommercialCta />",
  ].map((component) => pricingPage.indexOf(component));
  assert.deepEqual(pricingFlow, [...pricingFlow].sort((a, b) => a - b));
  assert.equal(existsSync("app/product-comparison"), false);
});

test("pricing explains Australian payments and accounting export boundaries", () => {
  const components = readFileSync("components/commercial-pricing.tsx", "utf8");

  assert.match(components, /Card, BECS direct debit and PayTo/);
  assert.match(components, /Your own Stripe account/);
  assert.match(
    components,
    /Connect Xero directly\. Export for Xero, QuickBooks or MYOB\. QuickBooks and MYOB are export-only\./,
  );
});

test("the public integrations surface remains exact and conservative", () => {
  assert.deepEqual(publicIntegrations, [
    {
      name: "Xero",
      description: "Connect directly to Xero, with exports also available.",
      mark: {
        kind: "image",
        src: "/assets/integrations/xero-logo.svg",
        width: 144,
        height: 144,
      },
    },
    {
      name: "QuickBooks®",
      description: "Export CSV statements for QuickBooks. No direct connection.",
      mark: {
        kind: "image",
        src: "/integration-logos/quickbooks-logo.png",
        width: 196,
        height: 196,
      },
    },
    {
      name: "MYOB",
      description: "Export OFX statements for MYOB. No direct connection.",
      mark: {
        kind: "text",
        text: "MYOB",
      },
    },
    {
      name: "Facebook",
      description: "New Facebook leads arrive in Movena automatically.",
      mark: {
        kind: "image",
        src: "/assets/integrations/facebook-logo.png",
        width: 2084,
        height: 2084,
      },
    },
    {
      name: "Google",
      description: "Bring Google marketing leads into Movena.",
      mark: {
        kind: "image",
        src: "/integration-logos/google-g-logo.png",
        width: 2820,
        height: 2820,
        layout: "google",
      },
    },
    {
      name: "WhatsApp",
      description: "Reply to enquiries on WhatsApp with the lead workflow.",
      mark: { kind: "text", text: "WhatsApp" },
    },
    {
      name: "SMS",
      description: "Reply to enquiries by text with the lead workflow.",
      mark: { kind: "text", text: "SMS" },
    },
    {
      name: "Kisi",
      description: "Access control integration, listed in Kisi’s marketplace.",
      href: "/integrations/kisi/",
      mark: {
        kind: "image",
        src: "/assets/integrations/kisi-logo.png",
        width: 228,
        height: 228,
      },
    },
    {
      name: "Apple Health",
      description: "Member-controlled workout and health data from iPhone.",
      mark: {
        kind: "image",
        src: "/integration-logos/apple-health-badge.svg",
        width: 122.747,
        height: 34.016,
        layout: "wordmark",
      },
    },
    {
      name: "Health Connect",
      description: "Member-controlled health and fitness data from Android.",
      mark: {
        kind: "image",
        src: "/assets/integrations/health-connect-logo.png",
        width: 192,
        height: 192,
      },
    },
    {
      name: "Stripe",
      description: "Take payments for memberships, bookings and gym purchases.",
      mark: {
        kind: "image",
        src: "/integration-logos/stripe-logo.svg",
        width: 360,
        height: 150,
        layout: "wordmark",
      },
    },
    {
      name: "ChatGPT",
      description: "Explore your gym’s performance and your own approved training information.",
      mark: {
        kind: "image",
        src: "/integration-logos/openai-blossom.svg",
        width: 716,
        height: 716,
        layout: "blossom",
      },
    },
    {
      name: "Claude by Anthropic",
      status: "Listed in Claude’s connector directory",
      href: "/help/ai-assistants/#claude",
      linkLabel: "How to connect Claude",
      description: "Ask about bookings, lead stages and overdue member check-ins at approved locations.",
      mark: {
        kind: "image",
        src: "/integration-logos/anthropic-symbol.svg",
        width: 92.2,
        height: 65,
      },
    },
  ]);

  const integrationCopy = JSON.stringify(publicIntegrations);
  const integrationCss = readFileSync("styles/integrations.css", "utf8");
  assert.doesNotMatch(integrationCopy, /HealthKit/);
  assert.doesNotMatch(
    integrationCopy,
    /Siri|Gemini|Apple Intelligence|App Intents/i,
  );
  assert.doesNotMatch(
    integrationCopy,
    /GymMaster|Mindbody|Hapana|competitor/i,
  );
  assert.doesNotMatch(
    integrationCopy,
    /apps\.apple\.com|play\.google\.com|QR code|download/i,
  );
  assert.doesNotMatch(
    JSON.stringify(
      publicIntegrations.find(({ name }) => name.startsWith("ChatGPT")),
    ),
    /booking health|fill rate|waitlist|MCP|owner|coach|member name|member ID/i,
  );
  assert.ok(publicIntegrations.every(({ name, mark }) =>
    ["MYOB", "WhatsApp", "SMS"].includes(name) ? mark.kind === "text" : mark.kind === "image",
  ));
  const claude = publicIntegrations.find(({ name }) => name === "Claude by Anthropic");
  assert.ok(claude && claude.name === "Claude by Anthropic");
  assert.equal(claude.status, "Listed in Claude’s connector directory");
  assert.equal(claude.href, "/help/ai-assistants/#claude");
  assert.match(claude.description, /approved locations/);

  const paidAddOns = optionalAddOns.map((addOn) => addOn.name);
  assert.doesNotMatch(paidAddOns.join(" "), /Apple Health|Health Connect/);
  assert.match(paidAddOns.join(" "), /Access control integration/);
  assert.doesNotMatch(paidAddOns.join(" "), /Kisi/);
  assert.match(integrationCss, /@media \(max-width: 860px\)/);
  assert.match(integrationCss, /@media \(max-width: 560px\)/);
});

test("Kisi partner proof links to the official listing and setup guide", () => {
  const page = readFileSync("app/integrations/page.tsx", "utf8");

  assert.match(page, /Kisi integration partner/);
  assert.match(page, /Listed in Kisi’s integration marketplace/);
  assert.match(page, /https:\/\/www\.getkisi\.com\/integrations\/movena/);
  assert.match(
    page,
    /https:\/\/docs\.kisi\.io\/marketplace\/fitness\/movena\//,
  );
  assert.match(page, /Kisi remains authoritative for doors/);
  assert.match(page, /For 24\/7 and unstaffed gyms/);
  assert.match(page, /Intuit and QuickBooks are trademarks of Intuit Inc\./);
  assert.match(
    page,
    /MYOB is a registered trademark of MYOB\s+Technology Pty Ltd\./,
  );
});
