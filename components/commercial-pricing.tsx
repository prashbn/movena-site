import { cache } from "react";

import { resolveCommercialPricing } from "@/lib/live-pricing";
import { siteConfig } from "@/lib/site-config";

// Money and trial days come from the Movena catalogue, read once per build
// (lib/live-pricing.ts); the committed strings in lib/commercial.ts are the
// fallback and the copy. One fetch is shared by every section on the page.
const getPricing = cache(() => resolveCommercialPricing());

export function PaymentOperations() {
  return (
    <section
      className="pricing-operations"
      aria-labelledby="pricing-operations-heading"
    >
      <div className="commercial-wrap pricing-operations__inner">
        <div className="pricing-operations__copy">
          <p className="commercial-kicker">Built for Australia</p>
          <h2 id="pricing-operations-heading">
            Take payment your way. Keep the numbers portable.
          </h2>
        </div>
        <dl className="pricing-operations__facts">
          <div>
            <dt>Payment methods</dt>
            <dd>Card, BECS direct debit and PayTo</dd>
          </div>
          <div>
            <dt>Where funds settle</dt>
            <dd>Your own Stripe account</dd>
          </div>
          <div>
            <dt>Accounting connections &amp; exports</dt>
            <dd>Connect Xero directly. Export for Xero, QuickBooks or MYOB—QuickBooks and MYOB are export-only.</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

export async function PackageCards() {
  const { packages } = await getPricing();
  return (
    <section className="commercial-section" aria-labelledby="packages-heading">
      <div className="commercial-wrap">
        <div className="commercial-section__heading">
          <p className="commercial-kicker">Packages</p>
          <h2 id="packages-heading">Movena packages</h2>
        </div>
        <div className="pricing-grid">
          {packages.map((movenaPackage) => (
            <article
              className={`pricing-card pricing-card--${movenaPackage.id}`}
              key={movenaPackage.id}
            >
              <div>
                <p className="pricing-card__name">{movenaPackage.name}</p>
                <p className="pricing-card__price">{movenaPackage.price}</p>
                {movenaPackage.trial ? (
                  <p className="pricing-card__trial">{movenaPackage.trial} for new gyms</p>
                ) : null}
                <p className="pricing-card__positioning">
                  {movenaPackage.positioning}
                </p>
              </div>
              <ul className="pricing-card__features">
                {movenaPackage.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
              <a className="commercial-button" href={siteConfig.contactHref}>
                Talk to Movena
              </a>
            </article>
          ))}
        </div>
        {packages.some((plan) => plan.trial) ? (
          <p className="pricing-trial-note">
            For eligible new gyms, the trial shown above is applied automatically
            at checkout. No code needed. It waives Movena subscription fees.
            Stripe processing and Stripe Billing fees, plus Movena’s platform
            administration fee, still apply where relevant.
          </p>
        ) : null}
      </div>
    </section>
  );
}

export async function PlatformFee() {
  const { platformFeeLabel, platformAdministrationFee } = await getPricing();
  return (
    <div className="commercial-wrap">
      <aside className="platform-fee" aria-label="Platform administration fee">
        <span>{platformFeeLabel}</span>
        <div className="platform-fee__copy">
          <p>{platformAdministrationFee}</p>
          <p>
            Stripe charges your connected account separately for payment
            processing and Stripe Billing on recurring memberships. Stripe sets
            those fees under your Stripe agreement.
          </p>
        </div>
      </aside>
    </div>
  );
}

export async function OptionalAddOns() {
  const { addOns } = await getPricing();
  return (
    <section
      className="commercial-section commercial-section--addons"
      aria-labelledby="addons-heading"
    >
      <div className="commercial-wrap">
        <div className="commercial-section__heading">
          <p className="commercial-kicker">Optional add-ons</p>
          <h2 id="addons-heading">Optional add-ons</h2>
        </div>
        <div className="addons-grid">
          {addOns.map((addOn) => (
            <article className="addon-card" key={addOn.name}>
              <p className="addon-card__name">{addOn.name}</p>
              <p className="addon-card__price">{addOn.price}</p>
              {"detail" in addOn ? (
                <p className="addon-card__detail">{addOn.detail}</p>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export async function PackageComparison() {
  const { comparisonRows } = await getPricing();
  const plans = ["Movena One", "Movena Collective", "Movena Enterprise"];

  return (
    <section
      id="compare"
      className="commercial-section comparison-section"
      aria-labelledby="comparison-heading"
    >
      <div className="commercial-wrap">
        <div className="commercial-section__heading">
          <p className="commercial-kicker">Packages</p>
          <h2 id="comparison-heading">Package comparison</h2>
        </div>
        <div className="comparison-table-wrap">
          <table className="comparison-table">
            <caption className="visually-hidden">
              Movena package comparison
            </caption>
            <thead>
              <tr>
                <th scope="col">Capability</th>
                {plans.map((plan) => (
                  <th scope="col" key={plan}>
                    {plan}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map(([capability, ...values]) => (
                <tr key={capability}>
                  <th scope="row">{capability}</th>
                  {values.map((value, index) => (
                    <td data-plan={plans[index]} key={plans[index]}>
                      {value}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export function MembershipOptions() {
  return (
    <section className="commercial-section pricing-membership-options" aria-labelledby="pricing-membership-options-heading">
      <div className="commercial-wrap">
        <div className="commercial-section__heading">
          <p className="commercial-kicker">Membership options</p>
          <h2 id="pricing-membership-options-heading">Set the rules that fit your gym.</h2>
        </div>
        <dl className="pricing-membership-options__list">
          <div>
            <dt>Joining fees</dt>
            <dd>Set a one-off joining fee on a membership plan. Your team can change or waive it when signing up a member through the staff checkout.</dd>
          </div>
          <div>
            <dt>Promotion codes</dt>
            <dd>Offer a discount on eligible memberships or packs paid through Stripe. Codes do not discount joining fees.</dd>
          </div>
          <div>
            <dt>Unused sessions</dt>
            <dd>Choose whether unused sessions from a limited recurring membership carry forward, and how long they last. Carry starts switched off.</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

export function CommercialCta() {
  return (
    <section className="commercial-cta" aria-labelledby="commercial-cta-heading">
      <div className="commercial-wrap commercial-cta__inner">
        <h2 id="commercial-cta-heading">Talk to Movena</h2>
        <a className="commercial-button" href={siteConfig.contactHref}>
          Talk to Movena
        </a>
      </div>
    </section>
  );
}
