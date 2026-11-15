import type { Metadata } from "next";

import { JsonLd } from "@/components/json-ld";
import { HomePageShell } from "@/components/page-shells";
import { createRouteMetadata } from "@/lib/metadata";
import { routeByPath } from "@/lib/routes";
import { resolveCommercialPricing } from "@/lib/live-pricing";
import { softwareStructuredData, websiteStructuredData } from "@/lib/structured-data";
import { showChristmasTrialPromotion } from "@/lib/trial-promotion";

const route = routeByPath("/");

export const metadata: Metadata = createRouteMetadata(route);

export default async function HomePage() {
  const showTrialPromotion = showChristmasTrialPromotion(await resolveCommercialPricing());
  return (
    <>
      <JsonLd data={websiteStructuredData} />
      <JsonLd data={softwareStructuredData} />
      <HomePageShell source={route.source} showTrialPromotion={showTrialPromotion} />
    </>
  );
}
