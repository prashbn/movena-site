import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import { readLegacyMainMarkup } from "../lib/legacy-content.ts";
import { rewriteWebsiteCapabilityCopy } from "../lib/website-capability-copy.ts";

test("member identity is prominent without promising universal gym access", () => {
  const members = readLegacyMainMarkup("members/index.html");
  assert.match(members, /<h1>One member\.<br>One Movena identity\.<\/h1>/);
  assert.match(members, /One account across participating Movena gyms/);
  assert.match(members, /Raw workout logs aren’t shared across gyms/);
  assert.match(members, /You join through their invite/);
  assert.match(members, /If your gym enables automatic promotion/);
  assert.doesNotMatch(members, /Different gyms\. Still you|access to every gym/i);
  assert.match(readLegacyMainMarkup("index.html"), /One Movena identity\./);
});

test("platform copy separates connections, exports and gym-enabled automation", () => {
  const platform = readLegacyMainMarkup("platform/index.html");
  assert.doesNotMatch(platform, /Book a walkthrough|attendance, minutes, or streaks|promotion happens automatically/);
  assert.match(platform, /Book a demo/);
  assert.match(platform, /automatic promotion when your gym enables it/);
  assert.match(platform, /classes attended, minutes attended or daily streaks/);
  assert.match(platform, /attendance-based goals/);
  assert.doesNotMatch(platform, /an owner refreshes flags|Recompute/);
  assert.match(platform, /owners connect Xero directly/);
  assert.match(platform, /QuickBooks and MYOB use exports, not direct connections/);
});

test("AI help agrees with Claude availability and preserves sharing safeguards", () => {
  const help = readLegacyMainMarkup("help/ai-assistants/index.html");
  assert.match(help, /Last updated: 25 December 2026/);
  assert.match(help, /You stay connected until you disconnect/);
  assert.doesNotMatch(help, /lasts one hour/);
  assert.match(help, /id="claude">Connect Claude/);
  assert.match(help, /Customize.*Connectors.*Discover/);
  assert.match(help, /Search Claude’s connector directory for <strong>Movena/);
  assert.match(help, /Claude needs separate approval/);
  assert.match(help, /assigned leads/);
  assert.match(help, /Staff-only and member-only connections can’t access these reports/);
  assert.match(help, /totals without names, contact details, notes or health data/);
  assert.doesNotMatch(help, /not yet available|in review|enabled in production/);
  assert.doesNotMatch(help, /Add custom connector|api\/mcp|Make the same choices as above/);
  assert.equal(help.match(/Every choice starts unticked/g)?.length, 2);
  assert.match(help, /The assistant can only read/);
  assert.match(help, /My training and My session health are separate choices/);
  assert.match(help, /Members aged 18 or over/);
  assert.match(help, /access is checked on every request/);
});

test("integration outcomes describe a connected journey without promising autonomous agents", () => {
  const page = readFileSync("app/integrations/page.tsx", "utf8");
  assert.match(page, /From the first enquiry to the gym floor/);
  for (const title of ["New lead", "Membership", "Booking", "Gym access"]) {
    assert.ok(page.includes(`title: "${title}"`));
  }
  const ai = readFileSync("components/ai-connections.tsx", "utf8");
  assert.match(page, /<AiConnections \/>/);
  assert.match(ai, /role, permissions and member consent/);
  assert.match(ai, /read-only answers/);
  assert.doesNotMatch(page, /AI responds to leads|AI assigns|AI checks completion|AI escalates|api\/mcp/i);
  assert.match(ai, /href="\/help\/ai-assistants\/#chatgpt"/);
});

test("capability refresh never rewrites legal policies or unrelated source pages", () => {
  for (const source of ["legal/privacy/index.html", "legal/terms/index.html", "help/index.html", "integrations/kisi/index.html"] as const) {
    assert.equal(rewriteWebsiteCapabilityCopy("Unchanged policy text", source), "Unchanged policy text");
  }
});
