import { readLegacyMainMarkup } from "@/lib/legacy-content";
import { Fragment } from "react";
import type { LegacySource } from "@/lib/routes";
import { HomeLoop } from "./home-loop";
import { HomePlatformDiscovery } from "./home-platform-discovery";
import { HomeEnquiryStory } from "./home-enquiry-story";
import { HomeBusinessConstellation } from "./home-business-constellation";
import { HomeTrainingDisciplines } from "./home-training-connection";
import { AiConnections } from "./ai-connections";
import { PlatformWebsiteJourney } from "./platform-website-journey";
import { rewriteHomepageForOwners } from "@/lib/home-owner-copy";
import { rewriteMarketingPageCopy } from "@/lib/marketing-page-copy";

type LegacyMainProps = {
  source: LegacySource;
  ownerHomepage?: boolean;
  showTrialPromotion?: boolean;
};

export function LegacyMain({ source, ownerHomepage = false, showTrialPromotion = false }: LegacyMainProps) {
  const originalMarkup = readLegacyMainMarkup(source);
  const markup = source === "index.html" && ownerHomepage
    ? rewriteHomepageForOwners(originalMarkup, showTrialPromotion) : rewriteMarketingPageCopy(originalMarkup, source);
  if (source === "index.html") {
    // Keep the frozen source; render interactive discovery and real product proof natively.
    const sections = markup.split(/(<section id="(?:members|loop|platform|disciplines)"[^>]*>[\s\S]*?<\/section>)/g);
    return <main id="main" className={ownerHomepage ? "home-owner-copy" : undefined}>{sections.map((section, index) => {
      if (section.startsWith('<section id="members"')) return <Fragment key="members">{ownerHomepage && <HomeBusinessConstellation />}<div dangerouslySetInnerHTML={{ __html: section }} /></Fragment>;
      if (section.startsWith('<section id="loop">')) return <HomeLoop key="loop" ownerFirst={ownerHomepage} />;
      if (section.startsWith('<section id="platform">')) return <div key="platform"><HomePlatformDiscovery ownerFirst={ownerHomepage} />{ownerHomepage && <HomeEnquiryStory />}<AiConnections ownerFirst={ownerHomepage} /></div>;
      if (section.startsWith('<section id="disciplines">')) return <HomeTrainingDisciplines key="disciplines" ownerFirst={ownerHomepage} />;
      return <div key={index} dangerouslySetInnerHTML={{ __html: section }} />;
    })}</main>;
  }
  if (source === "platform/index.html") {
    const marker = '<div class="wrap-band" style="margin-top:80px">';
    const insertion = markup.indexOf(marker);
    if (insertion === -1) throw new Error("Platform website section insertion point missing");
    return (
      <main id="main">
        <div dangerouslySetInnerHTML={{ __html: markup.slice(0, insertion) }} />
        <PlatformWebsiteJourney />
        <div dangerouslySetInnerHTML={{ __html: markup.slice(insertion) }} />
      </main>
    );
  }
  return (
    <main
      id="main"
      dangerouslySetInnerHTML={{ __html: markup }}
    />
  );
}
