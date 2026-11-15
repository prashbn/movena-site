import assert from "node:assert/strict";
import test from "node:test";

import { readLegacyMainMarkup } from "../lib/legacy-content.ts";
import { rewriteHomepageForOwners } from "../lib/home-owner-copy.ts";
import { staticCommercialPricing } from "../lib/live-pricing.ts";
import { showChristmasTrialPromotion } from "../lib/trial-promotion.ts";

const staticPricing = staticCommercialPricing();
const liveNinetyDayPricing = {
  ...staticPricing,
  source: "live" as const,
  packages: staticPricing.packages.map((plan) => ({
    ...plan,
    trial: plan.id === "enterprise" ? null : "90-day free trial",
  })),
};

test("the Christmas offer needs both live 90-day plans and an enabled switch", () => {
  assert.equal(showChristmasTrialPromotion(liveNinetyDayPricing, {}), true);
  assert.equal(showChristmasTrialPromotion(liveNinetyDayPricing, { MOVENA_CHRISTMAS_PROMO: "off" }), false);
  assert.equal(showChristmasTrialPromotion(staticPricing, {}), false);
  const changedPlan = {
    ...liveNinetyDayPricing,
    packages: liveNinetyDayPricing.packages.map((plan) =>
      plan.id === "collective" ? { ...plan, trial: "30-day free trial" } : plan,
    ),
  };
  assert.equal(showChristmasTrialPromotion(changedPlan, {}), false);
});

test("the optional homepage block states what the trial covers and links to pricing", () => {
  const original = readLegacyMainMarkup("index.html");
  const hidden = rewriteHomepageForOwners(original);
  const visible = rewriteHomepageForOwners(original, true);
  assert.doesNotMatch(hidden, /Christmas gift came early/);
  assert.match(visible, /Christmas gift came early/);
  assert.match(visible, /first 90 days of Movena plan fees/);
  assert.match(visible, /Stripe processing and Stripe Billing fees/);
  assert.match(visible, /Movena’s platform administration fee/);
  assert.match(visible, /href="\/pricing\/"/);
});
