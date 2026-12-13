"use client";

import { HomeDiscoveryIcon as Icon } from "./home-discovery-icon";
import { useStoryPlayback } from "./use-story-playback";

const symbols = {
  branch: "M6 4v12m0-4c0-6 12-1 12-7 M3 18a3 3 0 1 0 6 0 3 3 0 1 0-6 0 M15 5a3 3 0 1 0 6 0 3 3 0 1 0-6 0",
  message: "M3 5h18v14H3z M3 6l9 7 9-7",
  reply: "M20 12a8 8 0 0 1-8 8H4l2-3a8 8 0 1 1 14-5z M8 10h8m-8 4h5",
  wait: "M21 12a9 9 0 1 0-18 0 9 9 0 1 0 18 0 M12 7v5l3 2",
  book: "M4 5h16v16H4z M8 3v4m8-4v4 M4 10h16 M9 15l2 2 4-4",
  team: "M5 20v-2a6 6 0 0 1 12 0v2 M7 7a4 4 0 1 0 8 0 4 4 0 1 0-8 0",
  start: "M21 12a9 9 0 1 0-18 0 9 9 0 1 0 18 0 M17 12a5 5 0 1 0-10 0 5 5 0 1 0 10 0 M11 12h2",
  help: "M7 13V6a1.5 1.5 0 0 1 3 0v5-7a1.5 1.5 0 0 1 3 0v7-6a1.5 1.5 0 0 1 3 0v7-4a1.5 1.5 0 0 1 3 0v7a7 7 0 0 1-12 5l-4-6c-1-2 1-3 2-2l2 2",
  finish: "M5 5h14v14H5z",
};

function SymbolTile({ kind }: { kind: keyof typeof symbols }) {
  return (
    <span className={`studio-symbol studio-symbol--${kind}`}>
      <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d={symbols[kind]} />
      </svg>
    </span>
  );
}

const blocks = [
  ["branch", "Branch", "Choose a path by interest"],
  ["message", "Send a message", "Email, SMS or WhatsApp"],
  ["reply", "Reply", "Answer from your gym’s facts"],
  ["wait", "Wait for a reply", "Pause, then follow up"],
  ["book", "Book a session", "Offer a consultation, wait for YES"],
  ["team", "Team reminder", "Give your team a next action"],
] as const;

const nodes = [
  ["start", "New enquiry", "New website enquiry", "A lead enters the journey"],
  ["reply", "Reply", "Answer the gym question", "Answer from your gym’s facts"],
  ["book", "Book a session", "Offer an available consultation", "Offer a time, wait for YES"],
  ["help", "Human takeover", "Ask the team to help", "Bring in your team"],
  ["finish", "Finish", "Consultation booked", "End this journey"],
] as const;

const routes = [
  ["continue", "Continue", "M90 100 H300", "M90 100 V27 Q90 14 103 14 H287 Q300 14 300 27 V100"],
  ["ready", "Ready", "M300 100 H510", "M300 100 V27 Q300 14 313 14 H497 Q510 14 510 27 V100"],
  ["booked", "Booked", "M510 100 V300"],
  ["review", "Needs review", "M300 100 V300"],
  ["unavailable", "Unavailable", "M510 100 C390 115 460 300 367 300"],
] as const;

function JourneyCanvas() {
  return (
    <div className="studio-canvas">
      <div className="studio-caption">Test run · no messages or bookings</div>
      <div className="studio-map">
        <svg viewBox="0 0 600 400" preserveAspectRatio="none" fill="none">
          {routes.map(([id, , line, arch]) => (
            <g key={id}>
              <path className={arch && "studio-wide"} d={line} />
              {arch && <path className="studio-arch" d={arch} />}
              {id !== "review" && id !== "unavailable" && (
                <g className={`studio-motion studio-path studio-${id}`}>
                  <path className={arch && "studio-wide"} d={line} />
                  {arch && <path className="studio-arch" d={arch} />}
                </g>
              )}
            </g>
          ))}
        </svg>
        {routes.map(([id, label]) => (
          <span key={id} className={`studio-route studio-route--${id}`}>
            {label}
            {(id === "ready" || id === "booked") && <b className={`studio-motion studio-pick-${id}`}>{label}</b>}
          </span>
        ))}
        {nodes.map(([kind, type, title, detail]) => (
          <div key={kind} className={`studio-node studio-node--${kind}`}>
            <div><SymbolTile kind={kind} />{type}</div>
            <strong>{title}</strong>
            <span>{detail}</span>
            {kind !== "help" && <span className={`studio-motion studio-light studio-${kind}`}><Icon name="approval" /></span>}
          </div>
        ))}
      </div>
    </div>
  );
}

function TestPanel() {
  return (
    <div className="studio-panel">
      <strong>Meet your test lead</strong>
      <p>Fictional values. Watch the route change.</p>
      <div className="studio-fields">
        <div>Location<span>Northside</span></div>
        <div>Enquiry type<span>Membership enquiry</span></div>
        <div>Source channel<span>Meta lead form</span></div>
      </div>
      <div className="studio-motion studio-run"><Icon name="play" />Run test</div>
      <div className="studio-outcomes">
        {(["ready", "booked"] as const).map((choice, index) => (
          <div key={choice} className={`studio-motion studio-question studio-question--${choice}`}>
            <strong>Waiting for an outcome</strong>
            <p>What happens at “{nodes[index + 1][2]}”?</p>
            <div>
              <span>
                {choice === "ready" ? "Ready" : "Booked"}
                <b className={`studio-motion studio-pick-${choice}`}>{choice === "ready" ? "Ready" : "Booked"}</b>
              </span>
              <span>{choice === "ready" ? "Needs review" : "Unavailable"}</span>
              <span>Failed</span>
              {choice === "booked" && <span>Unknown</span>}
            </div>
          </div>
        ))}
        <div className="studio-motion studio-complete">
          <strong>Journey complete</strong>
          {nodes.filter(([kind]) => kind !== "help").map(([kind, , title]) => (
            <div key={kind} className={`studio-motion studio-step studio-step--${kind}`}><Icon name="approval" />{title}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function HomeWorkflowStudio() {
  const { frame, paused, setPaused, running } = useStoryPlayback();
  return (
    <section id="workflow-studio" className="home-studio" aria-label="Workflow Studio test journey">
      <div className="wrap">
        <div className="studio-intro">
          <div>
            <span className="kicker mono">Workflow Studio</span>
            <h2>Build the journey. Test it before any lead sees it.</h2>
          </div>
          <p className="sec-lede">Put together the steps your gym wants: replies, waits, a consultation offer and a handover to your team. Then run a test lead through it and choose what happens at each step. A test never sends a message or makes a booking.</p>
        </div>
        <p className="visually-hidden">
          A fictional enquiry enters the journey. Choosing Ready after the reply leads to a consultation offer.
          Choosing Booked completes the journey. A reply that needs review or an unavailable time would go to your team.
        </p>
        <div className="studio-example" ref={frame} data-running={running}>
          <div className="studio-window" id="studio-test" aria-hidden="true">
            <div className="studio-bar">
              <div className="studio-tabs">
                <span><svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" fill="none"><path d={symbols.branch} /></svg>Build</span>
                <span><Icon name="play" />Test journey</span>
              </div>
              <span>Draft · revision 6</span>
              <span><Icon name="approval" />All paths connected</span>
            </div>
            <div className="studio-body">
              <div className="studio-library">
                <strong>Your building blocks</strong>
                <p>Add a block. Make it yours.</p>
                {blocks.map(([kind, name, description]) => (
                  <div key={kind}>
                    <SymbolTile kind={kind} />
                    <div><strong>{name}</strong><span>{description}</span></div>
                  </div>
                ))}
              </div>
              <JourneyCanvas />
              <TestPanel />
            </div>
          </div>
          <div className="studio-note">
            Example journey. Test leads are fictional.
            <button type="button" aria-controls="studio-test" onClick={() => setPaused(value => !value)}>
              <Icon name={paused ? "play" : "pause"} />{paused ? "Play" : "Pause"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
