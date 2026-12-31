import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";

import { rewriteHomepageForOwners, withoutSectionNumbers } from "../lib/home-owner-copy.ts";
import { readLegacyMainMarkup } from "../lib/legacy-content.ts";
import { rewriteMarketingPageCopy } from "../lib/marketing-page-copy.ts";
import { platformCards, shortenPlatformPage } from "../lib/platform-page-summary.ts";
import { crmQuestions } from "../lib/platform-features.ts";

const source = "platform/index.html" as const;
const page = shortenPlatformPage(rewriteMarketingPageCopy(readLegacyMainMarkup(source), source), source);

test("Platform keeps a line for every feature and leaves out how it works", () => {
  for (const { text, points } of Object.values(platformCards)) {
    assert.ok(page.includes(text), text);
    assert.ok(points.length <= 4);
    for (const point of points) assert.ok(point.length <= 60 && page.includes(`<li>${point}</li>`), point);
  }
  assert.doesNotMatch(page, /four steps|screened|off by default|Email drafts|three steps/i);
  assert.match(page, /The lead workflow is an optional add-on for each location\./);
});

test("the Messaging card is unchanged", () => {
  assert.match(page, /one conversation per member, with your staff/);
});

test("the shorter copy applies to Platform only", () => {
  assert.equal(shortenPlatformPage("<h3>Check-in</h3><p>a</p><ul></ul>", "index.html"), "<h3>Check-in</h3><p>a</p><ul></ul>");
});

test("Gym CRM answers four questions", () => assert.equal(crmQuestions.length, 4));

test("the homepage has no section numbers and the old homepage is gone", () => {
  assert.doesNotMatch(withoutSectionNumbers(rewriteHomepageForOwners(readLegacyMainMarkup("index.html"))), /sec-num/);
  assert.equal(existsSync("app/review"), false);
});
