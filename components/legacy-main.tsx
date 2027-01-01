import { readLegacyMainMarkup } from "@/lib/legacy-content";
import { Fragment } from "react";
import type { LegacySource } from "@/lib/routes";
import { HomeKioskLeaderboard } from "./home-kiosk-leaderboard";
import { HomeLoop } from "./home-loop";
import { HomePlatformDiscovery } from "./home-platform-discovery";
import { HomeEnquiryStory } from "./home-enquiry-story";
import { HomeBusinessConstellation } from "./home-business-constellation";
import { HomeTrainingDisciplines } from "./home-training-connection";
import { AiConnections } from "./ai-connections";
import { PlatformWebsiteJourney } from "./platform-website-journey";
import { rewriteHomepageForOwners, withoutSectionNumbers } from "@/lib/home-owner-copy";
import { rewriteMarketingPageCopy } from "@/lib/marketing-page-copy";
import { addFloorPlans } from "@/lib/platform-floor-plans";
import { replacePlatformHeroPhoto } from "@/lib/platform-hero-photo";
import { withoutEmDashes } from "@/lib/plain-punctuation";
import { shortenPlatformPage } from "@/lib/platform-page-summary";

type LegacyMainProps = {
  source: LegacySource;
  ownerHomepage?: boolean;
  showTrialPromotion?: boolean;
};

export function LegacyMain({ source, ownerHomepage = false, showTrialPromotion = false }: LegacyMainProps) {
  const originalMarkup = readLegacyMainMarkup(source);
  const markup = withoutEmDashes(source === "index.html" && ownerHomepage
    ? withoutSectionNumbers(rewriteHomepageForOwners(originalMarkup, showTrialPromotion))
    : replacePlatformHeroPhoto(addFloorPlans(shortenPlatformPage(rewriteMarketingPageCopy(originalMarkup, source), source), source), source), source);
  if (source === "index.html") {
    // Keep the frozen source; render interactive discovery and real product proof natively.
    const sections = markup.split(/(<section id="(?:members|loop|platform|disciplines|retention)"[^>]*>[\s\S]*?<\/section>)/g);
    return <main id="main" className={ownerHomepage ? "home-owner-copy" : undefined}>{sections.map((section, index) => {
      if (section.startsWith('<section id="members"')) return <Fragment key="members">{ownerHomepage && <HomeBusinessConstellation />}<div dangerouslySetInnerHTML={{ __html: section }} /></Fragment>;
      if (section.startsWith('<section id="loop">')) return <HomeLoop key="loop" ownerFirst={ownerHomepage} />;
      if (section.startsWith('<section id="platform">')) return (
        <div key="platform">
          <HomePlatformDiscovery />
          {ownerHomepage && <HomeEnquiryStory />}
          <AiConnections ownerFirst={ownerHomepage} />
        </div>
      );
      if (section.startsWith('<section id="disciplines">')) return <HomeTrainingDisciplines key="disciplines" ownerFirst={ownerHomepage} />;
      if (ownerHomepage && section.startsWith('<section id="retention">')) {
        const content = section.match(/^<section id="retention">\s*<div class="wrap">([\s\S]*?)(<div class="ladder">[\s\S]*)<\/div>\s*<\/section>$/);
        if (!content) throw new Error("Homepage milestone section insertion point missing");
        return (
          <section key="retention" id="retention">
            <div className="wrap">
              <div className="home-retention-intro">
                <div>
                  <div dangerouslySetInnerHTML={{ __html: content[1] }} />
                  <div className="home-kiosk-copy">
                    <h3>Friendly competition at check-in</h3>
                    <p>Show this month’s class attendance on the check-in kiosk. Your team can leave anyone off the leaderboard if they’d prefer to keep their tally private.</p>
                  </div>
                </div>
                <HomeKioskLeaderboard />
              </div>
              <div dangerouslySetInnerHTML={{ __html: content[2] }} />
            </div>
          </section>
        );
      }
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
