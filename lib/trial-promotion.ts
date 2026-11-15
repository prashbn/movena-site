import type { CommercialPricing } from "./live-pricing.ts";
import { formatTrial } from "./live-pricing.ts";

export const christmasTrialDays = 90;

/** Set MOVENA_CHRISTMAS_PROMO=off and redeploy to hide the campaign block. */
export function showChristmasTrialPromotion(
  pricing: CommercialPricing,
  env: Record<string, string | undefined> = process.env,
): boolean {
  if (env.MOVENA_CHRISTMAS_PROMO?.trim().toLowerCase() === "off") return false;
  if (pricing.source !== "live") return false;
  const trial = formatTrial(christmasTrialDays);
  return (["one", "collective"] as const).every(
    (id) => pricing.packages.find((plan) => plan.id === id)?.trial === trial,
  );
}
