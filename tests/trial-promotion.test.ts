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
  assert.doesNotMatch(hidden, /90 days on us/);
  assert.match(visible, /Start the new year with Movena\./);
  assert.doesNotMatch(visible, /Christmas|sale\b|ends soon|limited time/i);
  assert.match(visible, /<h2 id="home-trial-promo-heading">90 days on us\.<\/h2>/);
  assert.match(visible, /home-trial-promo__art" aria-hidden="true"><svg/);
  assert.match(visible, /Your first 90 days of Movena subscription fees are on us\./);
  assert.match(visible, /For eligible new gyms, the 90-day subscription trial is applied automatically at checkout\. No code needed\./);
  assert.ok(visible.includes("For new gyms on Movena One or Collective. Stripe processing and Stripe Billing fees, plus Movena’s platform administration fee, still apply where relevant."));
  assert.match(visible, /href="\/pricing\/">See the plans/);
});
