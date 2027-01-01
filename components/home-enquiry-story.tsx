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
  instagram: "M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0M17.2 6.8h.01",
  messenger: "M12 3c5 0 9 3.7 9 8.5S17 20 12 20q-1.5 0-2.9-.4L6 21v-3.2Q3 15.5 3 11.5C3 6.7 7 3 12 3M7.5 13.5l3-3.2 3 2.2 3-3",
  review: "M9 9a3 3 0 1 1 5 2.3Q12 12.6 12 14m0 3h.01M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0",
  team: "M15 20v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M12 7.5a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0M16 4.2a3.5 3.5 0 0 1 0 6.6M18 14a4.5 4.5 0 0 1 4 4.5V20",
  replay: "M4 10a8 8 0 1 1 1 7 M4 4v6h6",
};

function SymbolIcon({ name }: { name: keyof typeof paths }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  );
}

function Prospect({ name }: { name: Enquiry["name"] }) {
  const priya = name === "Priya";
  const skin = priya ? "#c98156" : "#f1b78c";
  return (
    <div className="prospect" aria-hidden="true" data-port="prospect">
      <svg viewBox="0 0 64 64" fill="none">
        <circle cx="32" cy="32" r="32" fill={priya ? "#b5e6d7" : "#b8dafa"} />
        {priya && <path fill="#292333" d="M12 49C18 29 9 9 32 8c23 0 14 24 21 41Z" />}
        <path fill={priya ? "#187769" : "#3567a1"} d="M7 64q1-18 25-18t25 18" />
        <path fill={skin} d="M25 37h14v10q-7 10-14 0Z" />
        <path fill="#763c35" opacity=".28" d="M25 39h14v3q-5 6-14 5Z" />
        <path fill={skin} d="M18 26C18 5 46 5 46 26c6-2 5 8-1 8-5 15-21 15-26 0-6 0-7-10-1-8Z" />
        <path fill={priya ? "#292333" : "#493131"} d={priya
          ? "M17 30Q12 10 32 9t15 21Q37 23 35 16q-4 8-18 14"
          : "M18 30q-6-12 0-16l-2-5 7 1q15-10 21 2 8 0 2 18l-4-12q-9 6-21 3Z"} />
        <g stroke="#382932" strokeWidth="2.2" strokeLinecap="round">
          <path d="M26 28v1m12-1v1" />
          <path d="M28 35q4 4 8 0" strokeWidth="1.7" />
        </g>
      </svg>
      <strong>{name}</strong><small>Prospect</small>
    </div>
  );
}

function Connections({ source }: { source: number }) {
  const handover = "followUp" in enquiries[source];
  // Each time marks the end of a trip. Return trips run back towards the sender.
  const edges: {
    from: string; to: string; axis: string; style: string; times: number[]; returns?: number[];
  }[] = [
    ...enquiries.map(({ icon }, i) => ({
      from: icon, to: "intake", axis: "auto", style: "route-" + icon, times: i === source ? [cues.intake] : [],
    })),
    { from: "intake", to: "route", axis: "auto", style: "", times: [cues.route] },
    { from: "prospect", to: "route", axis: "down", style: "exchange",
      times: handover ? [cues.route, 5890, cues.followUp + 520] : [cues.route, 5890, cues.offer + 520, cues.yes + 520, cues.booked + 520],
      returns: handover ? [1] : [1, 2, 4] },
    { from: "route", to: "compose", axis: "across", style: "",
      times: handover ? [cues.compose, 5370, cues.recheck - 420] : [cues.compose, 5370], returns: [1] },
    { from: "compose", to: "invite", axis: "across", style: "",
      times: handover ? [cues.review] : [cues.offer, 9370, 10010], returns: [1] },
    { from: "invite", to: "finish", axis: "across", style: "success", times: [handover ? cues.handover : cues.booked] },
    { from: "compose", to: "knowledge", axis: "down", style: "auxline",
      times: handover ? [cues.knowledge, cues.draft, cues.recheck, cues.unknown] : [cues.knowledge, cues.draft], returns: [1, 3] },
  ];
  return (
    <svg className="wires" aria-hidden="true">
      <defs>
        <marker id="exchange-arrow" markerWidth="10" markerHeight="12" refX="10" refY="6"
          orient="auto-start-reverse" markerUnits="userSpaceOnUse">
          <path d="M1 2l4 4-4 4" fill="none" stroke="#9ed6ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </marker>
      </defs>
      {edges.map(edge => (
        <g key={edge.to + edge.from} className={edge.style} data-from={edge.from} data-to={edge.to}
          data-mobile-from={edge.to === "knowledge" ? "compose-label" : undefined}
          data-returns={edge.returns?.join(",")} data-axis={edge.axis} data-times={edge.times.join(",")}>
          <path className="wire" /><path className="stream" /><circle className="packet" r="4" />
        </g>
      ))}
    </svg>
  );
}

const hexagon = "M-2-20.7Q0-21.9 2-20.7L16.8-12.15Q18.8-11 18.8-8.7V8.7Q18.8 11 16.8 12.15L2 20.7Q0 21.9-2 20.7L-16.8 12.15Q-18.8 11-18.8 8.7V-8.7Q-18.8-11-16.8-12.15Z";
const cells = [[-21, -36.4], [21, -36.4], [42, 0], [-42, 0], [-21, 36.4], [21, 36.4], [0, 0]];

function KnowledgeHive({ recheck }: { recheck: boolean }) {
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
                {recheck && <g className="glint" data-in={cues.recheck + i * 55} data-out={cues.unknown + 320}><path d={hexagon} /></g>}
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
    ...("followUp" in lead ? [
      [cues.followUp, lead.handover.checking], [cues.unknown, lead.handover.reason],
      [cues.review, "Passing to your team"], [cues.handover, "Your team takes over"],
    ] as const : [
      [cues.search, "Finding a time"], [cues.offer, "Waiting for YES"],
      [cues.booking, "Booking with " + lead.coach.replace("Coach ", "")], [cues.booked, "Consultation booked"],
    ] as const),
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
    ...("followUp" in lead ? [
      ["invite", "review", "Needs review", lead.handover.node, "#efc179", cues.review],
      ["finish", "team", "Gym team", "Handed over", "#72dfbd", cues.handover],
    ] as const : [
      ["invite", "offer", "Offer a time", lead.offer, "#a9d6ff", cues.offer],
      ["finish", "booked", "Consultation", lead.time, "#72dfbd", cues.booked],
    ] as const),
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
      <strong>{icon === "booked" ? <><span>{title}</span><span>Booked</span></> : title}</strong>
      <small>{detail}</small>
    </div>
  ));
}

function Outcome({ lead }: { lead: Enquiry }) {
  if ("followUp" in lead) return (
    <div className="pair">
      <div className="note" data-in={cues.followUp}><small>{lead.name}</small>{lead.followUp}</div>
      <div className="handover" data-in={cues.unknown}>
        <SymbolIcon name="team" />
        <div>
          <strong>{lead.handover.reason}</strong>
          <span data-in={cues.handover}>Your gym team takes over the conversation.</span>
        </div>
      </div>
    </div>
  );
  const { invitation, confirmation } = consultation(lead);
  return (
    <>
      <div className="pair" data-out={cues.booked - 60}>
        <div className="note to" data-in={cues.offer}><small>{lead.offer}</small>{invitation}</div>
        <div className="note accepted" data-in={cues.yes}><small>{lead.name}</small>YES</div>
      </div>
      <div className="pair">
        <div className="note accepted" data-in={cues.booked - 60}><small>{lead.name}</small>YES</div>
        <div className="note to confirmed" data-in={cues.booked + 180}><small>✓ Booked</small>{confirmation}</div>
      </div>
    </>
  );
}

function Conversation({ lead }: { lead: Enquiry }) {
  const next = "followUp" in lead ? cues.followUp : cues.offer;
  return (
    <div className="netchat" aria-hidden="true">
      <div className="pair" data-out={next - 20}>
        <div className="note" data-in={0}><small>{lead.name}</small>{lead.question}</div>
        <div className="note to draft" data-in={cues.draft + 30}>
          <small><span data-in={cues.draft} data-out={cues.sent}>Draft</span><span data-in={cues.sent}>{lead.reply} ✓</span></small>
          {lead.answer}
        </div>
      </div>
      <Outcome lead={lead} />
    </div>
  );
}

export function HomeEnquiryStory({ crmPage = false }: { crmPage?: boolean }) {
  const { frame, source, select, seek, paused, setPaused, running } = useEnquiryPlayback();
  const lead = enquiries[source];

  return (
    <section id="enquiries" className="home-enquiry-story" aria-label="Lead follow-up">
      <div className="wrap">
        <div className="lead-intro">
          <div>
            <span className="kicker mono">Agentic workflows for leads · Optional add-on</span>
            <h2>From first message to booked consultation.</h2>
          </div>
          <p className="sec-lede">Movena answers enquiries using information your gym approves. Review replies or let Movena send them automatically. When a prospect replies YES to a time, Movena books the consultation. Questions without an approved answer, and booking requests on Instagram and Messenger, go to your team.</p>
        </div>
        <p className="visually-hidden" id="lead-summary">
          {lead.name} enquires via {lead.source}. Movena Intelligence drafts a reply using your gym’s knowledge.
          {lead.automatic ? " The reply goes out automatically." : " Coach Alex approves the reply."}
          {"followUp" in lead
            ? <> {lead.name} asks, “{lead.followUp}” {lead.handover.reason}: Movena passes the conversation to the gym team.</>
            : <> {lead.name} replies YES by {lead.offer} and books a 30-minute consultation with {lead.coach} on {lead.time}.</>}
        </p>
        <div className="lead-stage" ref={frame} data-running={running}>
          <div className="lead-network" id="lead-flow" role="group" aria-label="Choose an enquiry source" aria-describedby="lead-summary">
            <Connections source={source} />
            {enquiries.map(({ source: label, icon }, i) => (
              <button key={icon} type="button" className={"entry route-" + icon} aria-pressed={source === i}
                style={{ "--start": i * 4 + 1 } as CSSProperties} onClick={() => select(i)}>
                <span className="plate" data-port={icon} aria-hidden="true">
                  <SymbolIcon name={icon} />
                </span>
                <strong>{label}</strong>
              </button>
            ))}
            <Prospect name={lead.name} />
            <Steps lead={lead} />
            <KnowledgeHive recheck={"followUp" in lead} />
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
        {crmPage && <p className="crm-demo-note">Your lead workflow is only a few clicks away. You choose what goes out automatically and what your team checks first. The lead workflow is an optional add-on for each location.</p>}
        <div className="lead-note">
          <span>Instagram and Messenger are coming soon.</span>
          {!crmPage && <a className="link-arrow" href="/gym-crm/">Explore gym CRM <span aria-hidden="true">→</span></a>}
          <a href="/legal/privacy/">How we use your information</a>
        </div>
      </div>
    </section>
  );
}
