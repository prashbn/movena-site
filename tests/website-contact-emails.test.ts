import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import { readLegacyMainMarkup, readUnmodifiedLegacyMainMarkup } from "../lib/legacy-content.ts";
import type { LegacySource } from "../lib/routes.ts";
import { siteConfig } from "../lib/site-config.ts";
import { organizationStructuredData } from "../lib/structured-data.ts";
import { rewriteWebsiteContactEmails } from "../lib/website-contact-emails.ts";

const general = '<a href="mailto:info@movena.com.au">info@movena.com.au</a>';
const privacy = '<a href="mailto:privacy@movena.com.au">privacy@movena.com.au</a>';

test("the legal pages show their approved text without contact rewrites", () => {
  for (const [source, privacyLinks, generalLinks] of [
    ["legal/privacy/index.html", 7, 2],
    ["legal/terms/index.html", 4, 3],
  ] as [LegacySource, number, number][]) {
    const original = readUnmodifiedLegacyMainMarkup(source);
    assert.equal(rewriteWebsiteContactEmails(original, source), original);
    assert.equal(original.split(privacy).length - 1, privacyLinks);
    assert.equal(original.split(general).length - 1, generalLinks);
    assert.match(original, source === "legal/privacy/index.html" ? /Last updated: 2 January 2027/ : /Last updated: 31 December 2026/);
    assert.doesNotMatch(original, /DRAFT|\[publication date\]/);
  }
  assert.match(readLegacyMainMarkup("legal/privacy/index.html"), /Legal enquiries:<\/strong> <a href="mailto:info@movena\.com\.au">/);
});

test("the website policy keeps its own optional ad measurement disclosure", () => {
  const policy = readUnmodifiedLegacyMainMarkup("legal/privacy/index.html");
  assert.match(policy, /Optional ChatGPT ad measurement:/);
  assert.match(policy, /Ad measurement is a separate choice from Google Analytics/);
  assert.match(policy, /Where you separately allow ChatGPT ad measurement, OpenAI processes/);
  assert.doesNotMatch(policy, /share it with advertisers/);
});

test("help separates privacy requests from unchanged product support", () => {
  const help = readLegacyMainMarkup("help/index.html");
  assert.equal(help.match(/mailto:privacy@movena\.com\.au/g)?.length, 2);
  assert.equal(help.match(/mailto:support@movena\.com\.au/g)?.length, 3);
  assert.match(help, /General legal enquiries:<\/strong>.*mailto:info@movena\.com\.au/);
  assert.match(readLegacyMainMarkup("help/ai-assistants/index.html"), /Questions\? Write to.*mailto:privacy@movena\.com\.au/);
});

test("unrelated legacy pages, commercial form links, SEO and footer remain intact", () => {
  for (const source of ["index.html", "platform/index.html", "members/index.html", "integrations/kisi/index.html"] as LegacySource[]) {
    const original = readUnmodifiedLegacyMainMarkup(source);
    assert.equal(rewriteWebsiteContactEmails(original, source), original);
  }
  assert.equal(organizationStructuredData.email, "info@movena.com.au");
  assert.equal(siteConfig.contactHref, "/contact/");
  const footer = readFileSync("components/site-footer.tsx", "utf8");
  assert.doesNotMatch(footer, /salesEmail|privacyEmail|prashan@/);
  const pricing = readFileSync("components/commercial-pricing.tsx", "utf8");
  assert.match(pricing, /href=\{siteConfig.contactHref\}/);
  assert.doesNotMatch(pricing, /mailto:/);
});

test("the contact page exposes functional addresses without adding a founder address", () => {
  const page = readFileSync("app/contact/page.tsx", "utf8");
  for (const property of ["salesEmail", "email", "supportEmail"]) {
    assert.ok(page.includes(`href={\`mailto:${"${siteConfig." + property + "}"}\`}`));
  }
  assert.match(page, /<ContactForm \/>/);
  assert.doesNotMatch(page, /prashan@|developer@/);
});
