import Image from "next/image";
import Link from "next/link";

import { siteConfig } from "@/lib/site-config";

// Words approved by Prashan, 1 January 2027. He asked for the top to look like
// the homepage: white text over a full-width photo.
export function CrmHero() {
  return (
    <header className="photo-hero">
      <div className="photo-hero__panel">
        <Image className="photo-hero__photo" src="/article-photos/member-phone-wide-2000.jpg" alt="A woman in a gym reading a message on her phone"
          width={2000} height={1143} priority sizes="(max-width: 1440px) 100vw, 1440px" />
        <div className="photo-hero__copy">
          <p className="photo-hero__eyebrow">Gym CRM and lead management</p>
          <h1>It’s 9 pm. <br />Someone wants to join your gym.</h1>
          <p className="photo-hero__lede">By morning, they may have joined another one. Movena can answer tonight, offer them a time to visit and bring in your team when a person is needed.</p>
          <div className="hero-ctas">
            <Link className="btn btn-primary" href={siteConfig.contactHref}>Book a demo</Link>
            <Link className="btn btn-ghost" href="/pricing/">See pricing</Link>
          </div>
        </div>
      </div>
    </header>
  );
}

const sources = [
  { name: "Website", icon: "M6 3h10l4 4v13q0 1-1 1H5q-1 0-1-1V4q0-1 2-1M15 3v5h5M8 12h8m-8 4h5" },
  { name: "Facebook and Instagram ads", icon: "M4 10v4h3l8 4V6l-8 4zM18 9.5q2 2.5 0 5M8 14.5l1 5h2.5l-1-4" },
  { name: "Google ads", icon: "M17 10.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0M15.3 15.3L21 21" },
  { name: "SMS", icon: "M7 4h10a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4h-7l-6 3 1-4q-2-1-2-3V8a4 4 0 0 1 4-4 M8 9h8m-8 4h5" },
  { name: "WhatsApp", icon: "M3 21l1.4-5A9 9 0 1 1 8 20z M8 8q1-1 2 1l-1 2q1 3 4 4l2-1 2 1q0 3-4 2-6-2-6-8z" },
] as const;

export function CrmSources() {
  return (
    <section aria-labelledby="crm-capture-heading">
      <div className="wrap">
        <h2 id="crm-capture-heading">Wherever they ask, it lands in one place.</h2>
        <ul className="crm-sources">
          {sources.map(({ name, icon }) => (
            <li key={name}>
              <span aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={icon} /></svg>
              </span>
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// A drawing with made-up people: coloured blocks and statuses, not the product.
const stages = [
  { name: "New", people: [["Mia", "Website"], ["Josh", "Google ads"], ["Aisha", "SMS"]] },
  { name: "Contacted", people: [["Sam", "SMS"], ["Leo", "Instagram ad"]], call: "Leo" },
  { name: "Trial", people: [["Priya", "WhatsApp"], ["Dan", "Website"]], call: "Priya" },
  { name: "Joined", people: [["Grace", "Facebook ad"], ["Tom", "Website"], ["Ella", "WhatsApp"]] },
] as const;

export function CrmPipeline() {
  return (
    <section aria-labelledby="crm-funnel-heading">
      <div className="wrap">
        <h2 id="crm-funnel-heading">Know who needs a call today.</h2>
        <p className="sec-lede">See every enquiry, where it’s up to and who needs a follow-up, at each location.</p>
        <figure className="crm-pipeline">
          <div className="crm-pipeline__stage">
            {stages.map(stage => (
              <div className={`crm-pipeline__column crm-pipeline__column--${stage.name.toLowerCase()}`} key={stage.name}>
                <h3>{stage.name}</h3>
                <ul>
                  {stage.people.map(([person, source]) => {
                    const call = "call" in stage && stage.call === person;
                    return <li className={call ? "is-due" : undefined} key={person}>
                      <strong>{person}</strong><span>{source}</span>{call && <em>Call today</em>}
                    </li>;
                  })}
                </ul>
              </div>
            ))}
          </div>
          <figcaption>Illustration · Not a product screen</figcaption>
        </figure>
        <p className="feature-related"><Link className="link-arrow" href="/platform/">See the platform behind the CRM <span aria-hidden="true">→</span></Link></p>
      </div>
    </section>
  );
}
