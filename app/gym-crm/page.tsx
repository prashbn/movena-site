import type { Metadata } from "next";

import { CrmHero, CrmPipeline, CrmSources } from "@/components/crm-page-parts";
import { HomeEnquiryStory } from "@/components/home-enquiry-story";
import { FeatureClosing, FeatureQuestions, PlatformFeaturePage } from "@/components/platform-feature-page";
import { createRouteMetadata } from "@/lib/metadata";
import { crmQuestions } from "@/lib/platform-features";
import { routeByPath } from "@/lib/routes";

const route = routeByPath("/gym-crm/");
export const metadata: Metadata = createRouteMetadata(route);

export default function GymCrmPage() {
  return (
    <PlatformFeaturePage route={route} questions={crmQuestions}>
      <CrmHero />
      <HomeEnquiryStory crmPage />
      <CrmSources />
      <CrmPipeline />
      <FeatureQuestions questions={crmQuestions} />
      <FeatureClosing title="Let’s follow an enquiry through." relatedHref="/multi-location-gym-management/" relatedLabel="Explore multi-location management">
        Tell us how people find your gym today. We’ll show you how capture, follow-up and membership fit together in Movena.
      </FeatureClosing>
    </PlatformFeaturePage>
  );
}
