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
        photo="/assets/photos/front-desk-1000.jpg"
        alt="A gym team member at the front desk speaking with someone about joining"
      />
      <FeatureFacts items={["Forms, ads + messages", "Reminders + escalation", "You approve the email", "Funnel by location"]} />

      <section aria-labelledby="crm-capture-heading">
        <div className="wrap">
          <FeatureIntro id="crm-capture-heading" number="01" label="Capture" title="Bring enquiries together.">
            Your website, your ads and your team’s follow-up belong in the same conversation. Movena keeps your gym leads in one place.
          </FeatureIntro>
          <div className="caps">
            <article className="cap">
              <h3>From your website</h3>
              <p>Someone asks about a trial, a membership or getting started. Your website form brings the enquiry into Movena for your team to follow up.</p>
              <ul><li>Enquiries arrive in one lead list</li><li>Give each person a next step and a due time</li></ul>
            </article>
            <article className="cap">
              <h3>From your lead ads</h3>
              <p>Bring Facebook and Instagram lead ads, and Google lead forms, into the same place. Your team can work through enquiries together.</p>
              <ul><li>Facebook and Instagram lead capture</li><li>Google lead forms</li></ul>
            </article>
            <article className="cap" style={{ gridColumn: "1 / -1" }}>
              <h3>From your messages</h3>
              <p>Someone asks about joining by SMS, WhatsApp, Instagram or Facebook Messenger. With the lead workflow, Movena brings the conversation in beside your other enquiries.</p>
              <ul><li>Answer from approved information, or reply yourself</li><li>Hand a conversation back to Movena once your team has replied</li><li>Consultations requested on Instagram and Messenger go to your team</li></ul>
            </article>
          </div>
        </div>
      </section>

      <section className="band" aria-labelledby="crm-follow-up-heading">
        <div className="wrap split">
          <div className="feature-copy">
            <FeatureIntro id="crm-follow-up-heading" number="02" label="Follow up" title="Agentic workflows for gym leads." />
            <p>Set up your lead workflow in four steps: channels, replies, offers and review. Choose when Movena replies automatically and when your team reviews a draft. Pick a warm, friendly or professional tone, then preview a reply before you publish.</p>
            <p>Where to park. What a first visit includes. Movena reads your website and suggests the facts your leads ask about. Nothing is used until you approve it.</p>
            <p>If your gym hasn’t approved an answer, Movena passes the conversation to your team. Assign a person and a due time. Movena reminds them and escalates to you if the follow-up is overdue.</p>
          </div>
          <WorkflowExample label="Lead follow-up / Example" steps={[
            { title: "Answer the enquiry", detail: "Sam asks how long a first visit takes. Movena replies by SMS using your gym’s approved information." },
            { title: "Offer a consultation", detail: "Movena offers Sam a 30-minute appointment with Coach Alex on Thursday at 4 pm." },
            { title: "Book when Sam confirms", detail: "Sam replies YES. Movena adds the consultation to the coach’s calendar and sends a confirmation." },
          ]} />
        </div>
      </section>

      <section aria-labelledby="crm-drafts-heading">
        <div className="wrap">
          <FeatureIntro id="crm-drafts-heading" number="03" label="Email review" title="A draft you have the final say on.">
            When you choose to review emails, optional drafting uses your approved gym facts and may include a screened version of the lead’s latest email reply. Enquiry form answers are not used for drafting. You read it, edit it and approve it before anything is sent.
          </FeatureIntro>
          <div className="steps">
            <article className="card"><span className="n">01 / Context</span><h3>Start with what’s approved.</h3><p>Your approved gym facts and, when permitted, a screened latest email reply give the draft its starting point.</p></article>
            <article className="card"><span className="n">02 / Review</span><h3>Make it sound like you.</h3><p>Read the draft and edit it for the person you’re speaking with.</p></article>
            <article className="card"><span className="n">03 / Approval</span><h3>You decide when it’s ready.</h3><p>Approve the email before it is sent. Your team stays in control of the conversation.</p></article>
          </div>
          <p className="hero-note"><Link className="link-arrow" href="/legal/privacy/">How we use your information <span aria-hidden="true">→</span></Link></p>
        </div>
      </section>

      <section aria-labelledby="crm-funnel-heading">
        <div className="wrap">
          <FeatureIntro id="crm-funnel-heading" number="04" label="See what happens next" title="From the first reply to membership.">
            Keep the conversation and its progress together. See where enquiries move forward and where your team needs to follow up.
          </FeatureIntro>
          <div className="caps">
            <article className="cap"><h3>Replies stay with the lead.</h3><p>Replies come back into the lead. Your team can pick up the conversation with the latest context in view.</p><ul><li>Keep the enquiry and replies together</li><li>Convert a lead to a member without retyping their details</li></ul></article>
            <article className="cap"><h3>See the funnel by location.</h3><p>See contacted, trialled, converted and lost for each location. Keep local follow-up and the view across your business connected.</p><ul><li>Follow the lead through each stage</li><li>Compare the funnel across your locations</li></ul></article>
            <article className="cap"><h3>Follow up after the first visit.</h3><p>With the lead workflow, offer help booking a first class. Check in as a trial winds down, or after someone attends a consultation.</p><ul><li>Choose which messages go out</li><li>Decide whether your team approves them first</li></ul></article>
            <article className="cap"><h3>See what each location gets back.</h3><p>With the lead workflow, compare visits, trial use and new members by location and enquiry source.</p><ul><li>See attended visits, not only bookings</li><li>See which enquiries become members</li><li>See trials issued, booked, used and expired, and how many became memberships</li></ul></article>
            <article className="cap" style={{ gridColumn: "1 / -1" }}><h3>Start a free trial from the chat.</h3><p>Someone asks to try a class. You choose what happens next: Movena books them into a session, sends a link to start the trial, or asks your team to call.</p><ul><li>You choose the free trial Movena can start</li><li>They sign in and accept the trial before it starts</li><li>Choose what happens when no sessions are available</li></ul></article>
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
