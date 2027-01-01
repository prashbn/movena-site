import type { LegacySource } from "./routes.ts";

// Words approved by Prashan, 1 January 2027. Choosing a spot works on the web;
// don't promise it in the phone app until the app has it.
// Prashan, 1 January 2027: no product picture or machine drawings here, only
// coloured blocks and their statuses.
type Spot = "free" | "taken" | "yours" | "repair";
const rows: readonly { kind: "reformer" | "bike"; spots: readonly Spot[] }[] = [
  { kind: "reformer", spots: ["free", "taken", "taken", "free", "taken", "free"] },
  { kind: "reformer", spots: ["taken", "taken", "yours", "taken", "free", "free"] },
  { kind: "bike", spots: ["free", "taken", "repair", "taken", "free", "taken"] },
];
const marks: Record<Spot, string> = {
  free: "",
  taken: '<path d="m8 8 8 8m0-8-8 8"/>',
  yours: '<path d="m7 12.5 3.2 3.2L17 9"/>',
  repair: '<path d="M12 7v6m0 3.5v.1"/>',
};
const mark = (spot: Spot) => marks[spot] && `<svg viewBox="0 0 24 24" aria-hidden="true">${marks[spot]}</svg>`;
const block = (kind: string, spot: Spot) => `<span class="spot-block spot-block--${kind} spot-block--${spot}">${mark(spot)}</span>`;
const key = (kind: string, spot: Spot, label: string) => `<li>${block(kind, spot)}${label}</li>`;
const spotBlocksMarkup = `<figure class="spot-blocks"><div class="spot-blocks__stage"><div class="spot-blocks__room" role="img" aria-label="A drawing of a room with two rows of reformers and a row of bikes. Each block shows whether the spot is available, yours, reserved or out for repair.">${rows.map(({ kind, spots }) => spots.map(spot => block(kind, spot)).join("")).join("")}</div><ul class="spot-blocks__key">${key("reformer", "free", "Reformer")}${key("bike", "free", "Bike")}${key("reformer", "yours", "Your spot")}${key("reformer", "taken", "Reserved")}${key("bike", "repair", "Out for repair")}</ul></div><figcaption>Illustration · Not a product screen</figcaption></figure>`;

const floorPlansMarkup = `<div class="platform-floor-plans">
      <div class="platform-floor-plans__copy">
        <h3>Everyone has a favourite spot.</h3>
        <p>The reformer by the window. The bike at the back. Lay out your room once, and members choose their spot when they book on the web. Your team can see who’s where.</p>
        <ul>
          <li>Reformers, bikes, mats, rowers or your own spot types</li>
          <li>Choose which machines each class uses</li>
          <li>Mark a machine out for repair</li>
        </ul>
      </div>
      ${spotBlocksMarkup}
    </div>
    `;

/** Adds floor plans to "The day", after the timetable drawing and before the cards. */
export function addFloorPlans(markup: string, source: LegacySource): string {
  if (source !== "platform/index.html") return markup;
  const timetable = markup.indexOf('class="tt"');
  const cards = timetable === -1 ? -1 : markup.indexOf('<div class="caps"', timetable);
  if (cards === -1) throw new Error("Platform floor plans insertion point missing");
  return markup.slice(0, cards) + floorPlansMarkup + markup.slice(cards);
}
