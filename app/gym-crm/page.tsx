import type { Metadata } from "next";
import Link from "next/link";

import { FeatureClosing, FeatureFacts, FeatureHero, FeatureIntro, FeatureQuestions, PlatformFeaturePage, WorkflowExample } from "@/components/platform-feature-page";
import { createRouteMetadata } from "@/lib/metadata";
import { crmQuestions } from "@/lib/platform-features";
import { routeByPath } from "@/lib/routes";

const route = routeByPath("/gym-crm/");
export const metadata: Metadata = createRouteMetadata(route);

export default function GymCrmPage() {
  return (
    <PlatformFeaturePage route={route} questions={crmQuestions}>
      <FeatureHero
        eyebrow="Gym CRM and lead management"
        title={<>Every enquiry.<br />A clear next step.</>}
        description="Someone is thinking about joining your gym. Give your team one place to follow the conversation, arrange the next step and turn an enquiry into a member."
        wide
        photo="/article-photos/bench-chat-full-1600.jpg"
        alt="A gym team member talking with someone across a bench in the gym"
      />
      <FeatureFacts items={["Forms, ads + messages", "Reminders for your team", "You approve the facts", "Funnel by location"]} />

      <section aria-labelledby="crm-capture-heading">
        <div className="wrap">
          <FeatureIntro id="crm-capture-heading" number="01" label="Capture" title="Bring enquiries together.">
            Your website, your ads and your team’s follow-up belong in the same conversation. Movena keeps your gym leads in one place.
          </FeatureIntro>
          <div className="caps">
            <article className="cap">
              <h3>From your website</h3>
              <p>Someone asks about a trial, a membership or getting started. Your website form brings the enquiry into Movena for your team to follow up.</p>
                          </article>
            <article className="cap">
              <h3>From your lead ads</h3>
              <p>Bring Facebook and Instagram lead ads, and Google lead forms, into the same place. Your team can work through enquiries together.</p>
                          </article>
            <article className="cap" style={{ gridColumn: "1 / -1" }}>
              <h3>From your messages</h3>
              <p>Someone asks about joining by SMS or WhatsApp. With the lead workflow, Movena brings the conversation in beside your other enquiries. Instagram and Facebook Messenger are coming soon.</p>
                          </article>
          </div>
        </div>
      </section>

      <section className="band" aria-labelledby="crm-follow-up-heading">
        <div className="wrap split">
          <div className="feature-copy">
            <FeatureIntro id="crm-follow-up-heading" number="02" label="Follow up" title="Agentic workflows for gym leads." />
            <p>Movena answers enquiries, offers a visit and follows up when a lead goes quiet. It uses information you approve, and brings in your team when a person is needed.</p>
            <p>Your lead workflow is only a few clicks away. You choose what goes out automatically and what your team checks first.</p>
            <p>The lead workflow is an optional add-on for each location.</p>
            <p><Link className="link-arrow" href="/legal/privacy/">How we use your information <span aria-hidden="true">→</span></Link></p>
          </div>
          <WorkflowExample label="Lead follow-up / Example" steps={[
            { title: "Answer the enquiry", detail: "Sam asks how long a first visit takes. Movena replies by SMS using your gym’s approved information." },
            { title: "Offer a consultation", detail: "Movena offers Sam a 30-minute appointment with Coach Alex on Thursday at 4 pm." },
            { title: "Book when Sam confirms", detail: "Sam replies YES. Movena adds the consultation to the coach’s calendar and sends a confirmation." },
          ]} />
        </div>
      </section>

      <section aria-labelledby="crm-funnel-heading">
        <div className="wrap">
          <FeatureIntro id="crm-funnel-heading" number="03" label="See what happens next" title="From the first reply to membership.">
            Keep the conversation and its progress together. See where enquiries move forward and where your team needs to follow up.
          </FeatureIntro>
          <div className="caps">
            <article className="cap"><h3>Replies stay with the lead.</h3><p>Your team can pick up the conversation with the latest context in view.</p></article>
            <article className="cap"><h3>See the funnel by location.</h3><p>See which enquiries become members, at each location.</p></article>
            <article className="cap"><h3>Follow up after the first visit.</h3><p>Help someone book a first class, or check in as a trial winds down.</p></article>
            <article className="cap"><h3>Start a free trial from the chat.</h3><p>Someone asks to try a class? Movena can help them start.</p></article>
          </div>
          <p className="feature-related"><Link className="link-arrow" href="/platform/">See the platform behind the CRM <span aria-hidden="true">→</span></Link></p>
        </div>
      </section>

      <FeatureQuestions questions={crmQuestions} />
      <FeatureClosing title="Let’s follow an enquiry through." relatedHref="/multi-location-gym-management/" relatedLabel="Explore multi-location management">
        Tell us how people find your gym today. We’ll show you how capture, follow-up and membership fit together in Movena.
      </FeatureClosing>
    </PlatformFeaturePage>
  );
}
