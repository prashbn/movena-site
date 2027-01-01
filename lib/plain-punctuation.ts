import type { LegacySource } from "./routes";

// The legal pages are published documents, so their text is never changed here.
const legalSources: readonly LegacySource[] = ["legal/privacy/index.html", "legal/terms/index.html"];

const sentences: readonly [string, string][] = [
  // Home
  ["only with their permission—not another gym’s", "only with their permission, not another gym’s"],
  // Platform
  ["A gym floor between classes — racks", "A gym floor between classes: racks"],
  // Help
  ["your gym's name — it lets us", "your gym's name. It lets us"],
  ["same menu — stops", "same menu. Stops"],
  ["when you sign in — only when", "when you sign in, only when"],
  // Kisi
  ["modern fitness businesses — from", "modern fitness businesses, from"],
  ["without requiring a booking — no fobs", "without requiring a booking. No fobs"],
  ["in the organisation — no duplicate seats", "in the organisation, with no duplicate seats"],
  ["the physical environment — doors", "the physical environment: doors"],
  ["a participation gate — an eligible", "a participation gate: an eligible"],
  ["live event updates — there are", "live event updates. There are"],
  // The group name keeps its dash: Kisi really creates it that way.
  ["the group Movena created — <strong>", "the group Movena created, <strong>"],
  ["many users — enabling a location, adding facility access to a sold plan — check", "many users (enabling a location, adding facility access to a sold plan) check"],
  ["in Movena first — it revokes", "in Movena first. It revokes"],
];

/** Swaps the em dashes in a page for everyday punctuation. */
export function withoutEmDashes(markup: string, source: LegacySource): string {
  if (legalSources.includes(source)) return markup;
  let result = markup;
  for (const [before, after] of sentences) result = result.replaceAll(before, after);
  return result
    .replace(/<\/(b|strong)> — /g, "</$1>: ")
    .replace(/<\/a> — ([^<]*?)\.<\/li>/g, "</a> ($1).</li>")
    .replaceAll("app.movena.com.au — ", "app.movena.com.au · ");
}
