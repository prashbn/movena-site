import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import { ownerHomeWorkflows } from "../lib/home-owner-workflows.ts";
import { readLegacyMainMarkup } from "../lib/legacy-content.ts";

const platform = readFileSync("components/home-platform-discovery.tsx", "utf8");
const loop = readFileSync("components/home-loop.tsx", "utf8");
const css = readFileSync("styles/home-discovery.css", "utf8");

test("each discovery category has a three-step workflow and concise benefits", () => {
  assert.deepEqual(ownerHomeWorkflows.map(area => area.id), ["day", "money", "member", "team"]);
  for (const area of ownerHomeWorkflows) {
    assert.ok(area.description && area.example && area.note);
    for (const step of area.steps) assert.ok(step.title && step.detail && step.mode);
  }
  assert.match(platform, /Illustrative workflow · Not a product screen/);
});

test("the Loop connects three equal steps without implying front-desk retention access", () => {
  assert.match(loop, /01 \/ Record/);
  assert.match(loop, /02 \/ Keep/);
  assert.match(loop, /03 \/ Act/);
  assert.match(loop, /whether recorded by the coach or the member/);
  assert.match(loop, /Coaches and members record it\./);
  assert.match(loop, /Members see their progress\./);
  assert.match(loop, /Your team has context\./);
  assert.match(loop, /logged results build a training history/);
  assert.match(loop, /Attendance changes and milestone rewards/);
  assert.match(loop, /Illustrative workflow with example results/);
  assert.doesNotMatch(loop, /fortnight|Retention page|home-discovery-loop__member/);
  assert.match(css, /\.home-page \.home-loop-journey\s*\{[^}]*repeat\(3, minmax\(0, 1fr\)\)/);
  assert.match(css, /grid-template-rows: subgrid/);
  assert.match(css, /@media \(max-width: 1000px\)/);
});

test("tab discovery preserves keyboard navigation and stable accessible hidden panels", () => {
  for (const key of ["ArrowRight", "ArrowLeft", "Home", "End"]) assert.ok(platform.includes(`"${key}"`));
  assert.match(platform, /role="tablist"/);
  assert.match(platform, /role="tabpanel"/);
  assert.match(platform, /aria-controls=/);
  assert.match(platform, /tabs\.current\[next\]\?\.focus\(\)/);
  assert.match(platform, /hidden=\{index !== active\} inert=/);
  assert.match(css, /\.home-discovery-panel\[hidden\]\s*\{[^}]*visibility: hidden;[^}]*pointer-events: none;/);
  assert.match(css, /grid-area: 1 \/ 1/);
  assert.match(css, /focus-visible/);
});

test("homepage retention leads with benefits while preserving team choice and Kisi proof", () => {
  const homepage = readLegacyMainMarkup("index.html");
  assert.match(homepage, /Give members reasons to keep coming back/);
  assert.match(homepage, /Your team chooses the conversation/);
  assert.doesNotMatch(homepage, /Recompute|An owner refreshes|no attendance in 14 days/);
  assert.doesNotMatch(homepage, /attendance puts a member on your list/);
  assert.match(homepage, /Movena is listed in Kisi’s integration marketplace/);
});
