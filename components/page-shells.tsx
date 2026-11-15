import type { ReactNode } from "react";

import type { LegacySource, PublicPath } from "@/lib/routes";

import { LegacyMain } from "@/components/legacy-main";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SiteMotion } from "@/components/site-motion";

type MarketingPageShellProps = {
  source: LegacySource;
  activePath?: PublicPath;
};

export function HomePageShell({
  source,
  preserved = false,
  showTrialPromotion = false,
}: Pick<MarketingPageShellProps, "source"> & { preserved?: boolean; showTrialPromotion?: boolean }) {
  return (
    <div className="site-shell home-page">
      <a className="visually-hidden" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <LegacyMain source={source} ownerHomepage={!preserved} showTrialPromotion={!preserved && showTrialPromotion} />
      <SiteMotion />
      <SiteFooter marketing />
    </div>
  );
}

export function MarketingPageShell({
  source,
  activePath,
}: MarketingPageShellProps) {
  const pageClass = source === "members/index.html" ? " members-page"
    : source === "platform/index.html" ? " platform-page" : "";

  return (
    <div className={`site-shell marketing-page${pageClass}`}>
      <a className="visually-hidden" href="#main">
        Skip to content
      </a>
      <SiteHeader activePath={activePath} />
      <LegacyMain source={source} />
      <SiteMotion />
      <SiteFooter marketing />
    </div>
  );
}

type CommercialPageShellProps = {
  activePath: PublicPath;
  variant?: "commercial" | "platform";
  children: ReactNode;
};

export function CommercialPageShell({
  activePath,
  variant = "commercial",
  children,
}: CommercialPageShellProps) {
  return (
    <div className={variant === "platform"
      ? "site-shell marketing-page platform-page feature-page"
      : "site-shell commercial-page"}>
      <a className="visually-hidden" href="#main">
        Skip to content
      </a>
      <SiteHeader activePath={activePath} />
      <main id="main">{children}</main>
      <SiteMotion />
      <SiteFooter marketing />
    </div>
  );
}

type DocumentPageShellProps = {
  source: LegacySource;
};

export function DocumentPageShell({ source }: DocumentPageShellProps) {
  return (
    <div className="doc site-shell document-page">
      <a className="visually-hidden" href="#main">
        Skip to content
      </a>
      <SiteHeader variant="document" />
      <LegacyMain source={source} />
      <SiteFooter />
    </div>
  );
}
