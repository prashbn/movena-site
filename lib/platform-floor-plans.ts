import type { LegacySource } from "./routes.ts";
import { classMapMarkup } from "./product-pieces.ts";

// Words approved by Prashan, 1 January 2027. Choosing a spot works on the web;
// don't promise it in the phone app until the app has it.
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
      ${classMapMarkup}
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
