"use client";

import type { CSSProperties } from "react";
import { consultation, enquiries, type Enquiry } from "@/lib/enquiry-story";
import { cues, duration, useEnquiryPlayback } from "./enquiry-playback";
import { HomeDiscoveryIcon as Icon } from "./home-discovery-icon";

const paths = {
  sms: "M7 4h10a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4h-7l-6 3 1-4q-2-1-2-3V8a4 4 0 0 1 4-4 M8 9h8m-8 4h5",
  wa: "M3 21l1.4-5A9 9 0 1 1 8 20z M8 8q1-1 2 1l-1 2q1 3 4 4l2-1 2 1q0 3-4 2-6-2-6-8z",
  form: "M6 3h10l4 4v13q0 1-1 1H5q-1 0-1-1V4q0-1 2-1M15 3v5h5M8 12h8m-8 4h5",
  split: "M4 5a2 2 0 1 0 4 0 2 2 0 1 0-4 0M16 5a2 2 0 1 0 4 0 2 2 0 1 0-4 0M16 19a2 2 0 1 0 4 0 2 2 0 1 0-4 0M8 5h8M6 7v7q0 5 5 5h5",
  inbox: "M3 13l3-9h12l3 9v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z M3 13h5l1.5 3h5L16 13h5",
  offer: "M3 9h18M7 2v4M17 2v4M5 4h14q2 0 2 2v13q0 2-2 2H5q-2 0-2-2V6q0-2 2-2M12 12v6m-3-3h6",
  booked: "M3 9h18M7 2v4M17 2v4M5 4h14q2 0 2 2v13q0 2-2 2H5q-2 0-2-2V6q0-2 2-2M8.5 15l2.5 2.5 5-5",
  meta: "M1.5 15.5C1.5 10 5 5 8 5c4.5 0 8.1 13.3 11.7 13.3 5.1 0 2.3-13.3-3.4-13.3C11.1 5 8.6 18.3 4.5 18.3c-2 0-3-1-3-2.8z",
  replay: "M4 10a8 8 0 1 1 1 7 M4 4v6h6",
};

function SymbolIcon({ name }: { name: keyof typeof paths }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  );
}

function Connections({ source }: { source: number }) {
  const edges = [
    ...enquiries.map(({ icon }, i) => ({
      from: icon, to: "intake", axis: "auto", style: "route-" + icon, times: i === source ? [cues.intake] : [],
    })),
    { from: "intake", to: "route", axis: "auto", style: "", times: [cues.route] },
    { from: "route", to: "compose", axis: "across", style: "", times: [cues.compose, 5370] },
    { from: "compose", to: "invite", axis: "across", style: "", times: [cues.offer, 9370, 10010] },
    { from: "invite", to: "finish", axis: "across", style: "success", times: [cues.booked] },
    { from: "compose", to: "knowledge", axis: "down", style: "auxline", times: [cues.knowledge, cues.draft] },
  ];
  return (
    <svg className="wires" aria-hidden="true">
      {edges.map(edge => (
        <g key={edge.to + edge.from} className={edge.style} data-from={edge.from} data-to={edge.to}
          data-mobile-from={edge.to === "knowledge" ? "compose-label" : undefined}
          data-axis={edge.axis} data-times={edge.times.join(",")}>
          <path className="wire" /><path className="stream" /><circle className="packet" r="4" />
        </g>
      ))}
    </svg>
  );
}

const hexagon = "M-2-20.7Q0-21.9 2-20.7L16.8-12.15Q18.8-11 18.8-8.7V8.7Q18.8 11 16.8 12.15L2 20.7Q0 21.9-2 20.7L-16.8 12.15Q-18.8 11-18.8 8.7V-8.7Q-18.8-11-16.8-12.15Z";
const cells = [[-21, -36.4], [21, -36.4], [42, 0], [-42, 0], [-21, 36.4], [21, 36.4], [0, 0]];

function KnowledgeHive() {
  return (
    <div aria-hidden="true" className="satellite lit" data-lit={cues.knowledge}>
      <div className="honeycomb" data-port="knowledge">
        <svg viewBox="-64 -60 128 120">
          <defs>
            <linearGradient id="lead-honey" x2="0.25" y2="1">
              <stop stopColor="#f9d08b" /><stop offset="1" stopColor="#cf8d38" />
            </linearGradient>
            <linearGradient id="lead-nectar" x2="0.3" y2="1">
              <stop stopColor="#98662d" /><stop offset="1" stopColor="#4b3925" />
            </linearGradient>
          </defs>
          <path d="M0 -60V-23" stroke="#546778" strokeWidth="1.6" />
          <g data-in={cues.knowledge}>
            <path d="M0 -60V-23" stroke="#f4bc63" strokeWidth="1.7" /><circle cy="-57" r="3" />
          </g>
          {cells.map(([x, y], i) => {
            const at = cues.knowledge + i * 95;
            const centre = i === cells.length - 1;
            const glyph = centre
              ? <path className="layers" d="M-10-4L0-9L10-4L0 1Z M-10 0L0 5L10 0 M-10 4L0 9L10 4" />
              : <circle r="3.3" />;
            return (
              <g key={i} className={centre ? "core-cell" : "cell"} transform={"translate(" + x + " " + y + ")"}>
                <path className="shell" d={hexagon} />{glyph}
                <g className="lit-cell" data-in={at}><path d={hexagon} className="shell" />{glyph}</g>
                <g className="glint" data-in={at} data-out={at + 580}><path d={hexagon} /></g>
              </g>
            );
          })}
        </svg>
      </div>
      <strong>Your gym’s knowledge</strong>
    </div>
  );
}

function Activity({ lead }: { lead: Enquiry }) {
  const steps = [
    [0, "Lead follow-up"], [cues.compose, "Reviewing the enquiry"], [cues.draft, "Drafting a reply"],
    [cues.sent, lead.automatic ? "Reply sent automatically" : "Approved by " + lead.coach],
    [cues.search, "Finding a time"], [cues.offer, "Waiting for YES"],
    [cues.booking, "Booking with " + lead.coach.replace("Coach ", "")], [cues.booked, "Consultation booked"],
  ] as const;
  return steps.map(([time, label], index) => (
    <span key={time} data-in={time} data-out={steps[index + 1]?.[0]}>{label}</span>
  ));
}

function Steps({ lead }: { lead: Enquiry }) {
  const nodes = [
    ["intake", "inbox", "New enquiry", lead.name, "#acc7dc", cues.intake],
    ["route", "split", "Channel", lead.reply, "#96ceff", cues.route],
    ["compose", "mark", "Movena", "Intelligence", "#daad65", cues.compose],
    ["invite", "offer", "Offer a time", lead.offer, "#a9d6ff", cues.offer],
    ["finish", "booked", "Consultation", lead.time, "#72dfbd", cues.booked],
  ] as const;
  return nodes.map(([id, icon, title, detail, colour, time], index) => (
    <div key={id} className={"unit lit " + id} aria-hidden="true" data-lit={time} data-port={id + "-label"}
      style={{ "--col": index + 2, "--start": (index - 1) * 5 + 1, "--glyph": colour } as CSSProperties}>
      <div className="plate" data-port={id}>
        {icon === "mark" ? <>
          <div className="word">
            <svg viewBox="0 0 64 64"><use href="/brand/dark/favicon.svg#movena-symbol" transform="translate(7 18.58) scale(.05102040816)" /></svg>
            <span>Movena Intelligence</span>
          </div>
          <div className="activity"><Activity lead={lead} /></div>
        </> : <SymbolIcon name={icon} />}
        <i data-in={icon === "mark" ? cues.booked : time + 320}><Icon name="approval" /></i>
      </div>
      <strong>{id === "finish" ? <><span>{title}</span><span>Booked</span></> : title}</strong>
      <small>{detail}</small>
    </div>
  ));
}

function Conversation({ lead }: { lead: Enquiry }) {
  const { invitation, confirmation } = consultation(lead);
  return (
    <div className="netchat" aria-hidden="true">
      <div className="pair" data-out={cues.offer - 20}>
        <div className="note" data-in={0}><small>{lead.name}</small>{lead.question}</div>
        <div className="note to draft" data-in={cues.draft + 30}>
          <small><span data-in={cues.draft} data-out={cues.sent}>Draft</span><span data-in={cues.sent}>{lead.reply} ✓</span></small>
          {lead.answer}
        </div>
      </div>
      <div className="pair" data-out={cues.booked - 60}>
        <div className="note to" data-in={cues.offer}><small>{lead.offer}</small>{invitation}</div>
        <div className="note accepted" data-in={cues.yes}><small>{lead.name}</small>YES</div>
      </div>
      <div className="pair">
        <div className="note accepted" data-in={cues.booked - 60}><small>{lead.name}</small>YES</div>
        <div className="note to confirmed" data-in={cues.booked + 180}><small>✓ Booked</small>{confirmation}</div>
      </div>
    </div>
  );
}

export function HomeEnquiryStory() {
  const { frame, source, select, seek, paused, setPaused, running } = useEnquiryPlayback();
  const lead = enquiries[source];

  return (
    <section id="enquiries" className="home-enquiry-story" aria-label="Lead follow-up">
      <div className="wrap">
        <div className="lead-intro">
          <div>
            <span className="kicker mono">Lead follow-up</span>
            <h2>From first message to booked consultation.</h2>
          </div>
          <p className="sec-lede">Once you start follow-up, Movena uses what you’ve shared about your gym to draft a reply. Your team can review it or let it send automatically. When the lead says yes, Movena books the consultation.</p>
        </div>
        <p className="visually-hidden" id="lead-summary">
          {lead.name} enquires via {lead.source}. Movena Intelligence drafts a reply using your gym’s knowledge.
          {lead.automatic ? " The reply goes out automatically." : " Coach Alex approves the reply."}
          {" "}{lead.name} replies YES by {lead.offer} and books a 30-minute consultation with {lead.coach} on {lead.time}.
        </p>
        <div className="lead-stage" ref={frame} data-running={running}>
          <div className="lead-network" id="lead-flow" role="group" aria-label="Choose an enquiry source" aria-describedby="lead-summary">
            <Connections source={source} />
            {enquiries.map(({ source: label, icon }, i) => (
              <button key={icon} type="button" className={"entry route-" + icon} aria-pressed={source === i}
                style={{ "--start": i * 4 + 1 } as CSSProperties} onClick={() => select(i)}>
                <span className="plate" data-port={icon} aria-hidden="true">
                  {icon === "google" ? <span className="google-mark" /> : <SymbolIcon name={icon} />}
                </span>
                <strong>{label}</strong>
              </button>
            ))}
            <Steps lead={lead} />
            <KnowledgeHive />
            <div className="phone-progress" aria-hidden="true"><Activity lead={lead} /></div>
            <Conversation lead={lead} />
          </div>
          <div className="lead-playback">
            <button type="button" aria-controls="lead-flow" onClick={() => setPaused(value => !value)}>
              <Icon name={paused ? "play" : "pause"} />{paused ? "Play" : "Pause"}
            </button>
            <button type="button" aria-label="Replay from start" aria-controls="lead-flow" onClick={() => select(source)}>
              <SymbolIcon name="replay" />
            </button>
            <input aria-label="Journey timeline" type="range" min={0} max={duration} step={10} defaultValue={0} onChange={event => seek(event.currentTarget.valueAsNumber)} />
            <span className="lead-clock mono" aria-hidden="true">0:00 / 0:14</span>
          </div>
        </div>
        <div className="lead-note">
          <span>Choose a source to try it. Example gym, people and messages.</span>
          <a className="link-arrow" href="/gym-crm/">Explore gym CRM <span aria-hidden="true">→</span></a>
          <a href="/legal/privacy/">How we use your information</a>
        </div>
      </div>
    </section>
  );
}
