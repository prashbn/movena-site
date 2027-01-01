import assert from "node:assert/strict";
import test from "node:test";

import { blogPosts } from "../lib/blog.ts";
import { packageComparisonRows } from "../lib/commercial.ts";
import { faqItems } from "../lib/faq.ts";
import { readLegacyMainMarkup } from "../lib/legacy-content.ts";
import { withoutEmDashes } from "../lib/plain-punctuation.ts";
import { publicRoutes } from "../lib/routes.ts";

// Kisi really creates a group with this name, so the page has to match it.
const kisiGroupName = "Movena Members — [location name]";

test("the site text has no em dashes", () => {
  for (const source of ["help/index.html", "help/ai-assistants/index.html", "integrations/kisi/index.html"] as const) {
    const markup = withoutEmDashes(readLegacyMainMarkup(source), source).replace(kisiGroupName, "");
    assert.doesNotMatch(markup, /—|&mdash;/, source);
  }
  for (const content of [blogPosts, packageComparisonRows, faqItems, publicRoutes]) {
    assert.doesNotMatch(JSON.stringify(content), /—/);
  }
});

test("the published legal documents keep their exact text", () => {
  for (const source of ["legal/privacy/index.html", "legal/terms/index.html"] as const) {
    const markup = readLegacyMainMarkup(source);
    assert.equal(withoutEmDashes(markup, source), markup);
  }
});
