"use client";

import { useEffect, useRef, useState } from "react";
import { enquiries } from "@/lib/enquiry-story";
import { HomeDiscoveryIcon as Icon } from "./home-discovery-icon";

type Enquiry = (typeof enquiries)[number];

function EnquiryLane({ lead }: { lead: Enquiry }) {
  return (
    <div className="lead-window">
      <div className="lead-window__bar">
        <div>
          <strong>{lead.source} lead form</strong>
          <span>{lead.origin}</span>
        </div>
        <div className="lead-channels">
          {["SMS", "WhatsApp", "Email"].map(channel => (
            <span key={channel}>
              {channel}
              {channel === lead.reply && <b className="lead-motion lead-reply-channel">{channel}</b>}
              {channel === lead.offer && <b className="lead-motion lead-offer-channel">{channel}</b>}
            </span>
          ))}
        </div>
      </div>
      <div className="lead-pipeline">
        <span>New</span><span>Consultation booked</span><span>Member</span>
        <div className="lead-track">
          <div className="lead-motion lead-pass">
            <div className="lead-motion lead-person"><b>{lead.name[0]}</b>{lead.name}</div>
          </div>
        </div>
      </div>
      <div className="lead-scenes">
        <div className="lead-motion lead-intake">
          <Icon name="followup" />
          <strong>{lead.reply === "WhatsApp" ? "Priya messages on WhatsApp" : "New enquiry from Sam"}</strong>
          <span>Your team starts follow-up</span>
        </div>
        <div className="lead-motion lead-pass">
          <div className="lead-motion lead-chat">
            <div className="lead-message">
              <strong><Icon name={lead.reply === "SMS" ? "approval" : "chat"} />
                {lead.reply === "SMS" ? "Approved by Coach Alex" : "Automatic reply · WhatsApp"}
              </strong>
              {lead.message}
            </div>
            <div className="lead-motion lead-message lead-offer">
              {lead.offer !== lead.reply && <strong><Icon name="enquiry" />Email</strong>}
              {lead.invitation}
            </div>
            <div className="lead-motion lead-yes"><span>{lead.name}</span> YES</div>
          </div>
          <div className="lead-motion lead-result">
            <div className="lead-event">
              <Icon name="day" />
              <div><strong>Consultation · {lead.coach}</strong><span>{lead.time} · 30 min</span></div>
            </div>
            <div className="lead-motion lead-confirmed"><Icon name="approval" /> {lead.offer} confirmation sent</div>
            <div className="lead-motion lead-joined">
              <Icon name="membership" />
              <div><strong>{lead.name} joined</strong><span>{lead.joined}</span></div>
              <Icon name="approval" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function HomeEnquiryStory() {
  const frame = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const target = frame.current;
    if (!target) return;
    let inView = false;
    const update = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      update();
    });
    observer.observe(target);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  return (
    <section id="enquiries" className="home-enquiry-story" aria-label="Lead follow-up, from enquiry to membership">
      <div className="wrap">
        <div className="lead-intro">
          <div>
            <span className="kicker mono">Lead follow-up</span>
            <h2>Enquiry answered.<br />Consultation booked.</h2>
          </div>
          <p className="sec-lede">Follow up with leads from Meta, Google and your website. With workflows enabled, Movena uses your gym’s details to draft SMS, WhatsApp and email replies. Choose which need approval and which go out automatically. A YES by SMS or email books an available time in a coach’s calendar.</p>
        </div>
        <p className="visually-hidden">
          Northside Strength starts follow-up for two ad enquiries. Coach Alex approves an SMS for Sam, who came from Instagram.
          Priya came from a Google search ad and messages the gym on WhatsApp. The gym replies automatically on WhatsApp and offers a consultation by email.
          Both reply YES. Sam books with Coach Alex for Thursday at 4 pm and later joins on an unlimited membership.
          Priya books with Coach Jordan for Saturday at 9:30 am and later buys a 10-class pack.
        </p>
        <div className="lead-stage" ref={frame} data-running={visible && !paused}>
          <div className="lead-toolbar">
            <div className="lead-sources" aria-hidden="true">
              <span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17" cy="7" r="0.5" />
                </svg>
                Meta
              </span>
              <span><Icon name="desk" />Website form</span>
              <span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="10" cy="10" r="7" /><path d="m15 15 6 6" />
                </svg>
                Google
              </span>
            </div>
            <button type="button" aria-controls="lead-lanes" onClick={() => setPaused(value => !value)}>
              <Icon name={paused ? "play" : "pause"} />{paused ? "Play" : "Pause"}
            </button>
          </div>
          <div className="lead-lanes" id="lead-lanes" aria-hidden="true">
            {enquiries.map(lead => <EnquiryLane lead={lead} key={lead.name} />)}
          </div>
        </div>
        <div className="lead-note">
          <span>Example gym, people and messages.</span>
          <a className="link-arrow" href="/gym-crm/">Explore gym CRM <span aria-hidden="true">→</span></a>
          <a href="/legal/privacy/">How we use your information</a>
        </div>
      </div>
    </section>
  );
}
