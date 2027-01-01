// Small pieces of real product screens (Prashan, 30 and 31 December 2026): no
// whole screens, side menu, test gym or test user on the public site. Captured
// from the made-up gym Northside Strength.
type Piece = { file: string; width: number; height: number; alt: string; wide?: boolean };

const caption = "From the product · Demonstration data";

const overview: readonly Piece[] = [
  { file: "monthly-revenue.png", width: 678, height: 369, alt: "Estimated monthly recurring revenue and the amount collected this month" },
  { file: "active-members.png", width: 678, height: 369, alt: "Active members and new members this week" },
  { file: "new-leads.png", width: 678, height: 369, alt: "New leads not contacted yet" },
  { file: "todays-fill.png", width: 678, height: 369, alt: "How full today’s sessions are" },
  { file: "todays-sessions.png", width: 1644, height: 990, alt: "Today’s sessions with each coach and the places booked", wide: true },
];

const program: readonly Piece[] = [
  { file: "workout.png", width: 1230, height: 399, alt: "A published workout with its exercises", wide: true },
  { file: "program.png", width: 1950, height: 252, alt: "An eight-week strength program for personal training, open gym and classes", wide: true },
];

const financials: readonly Piece[] = [
  { file: "money-by-location.png", width: 1410, height: 426, alt: "Money collected this month at three locations", wide: true },
  { file: "money-by-product.png", width: 1410, height: 756, alt: "Money collected this month by membership and pack", wide: true },
];

function piecesMarkup(pieces: readonly Piece[], phone = false): string {
  const images = pieces.map(({ file, width, height, alt, wide }) =>
    `<img class="product-piece${wide ? " product-piece--wide" : ""}" src="/product-pieces/${file}" width="${width}" height="${height}" loading="lazy" decoding="async" alt="${alt}">`).join("");
  const device = phone
    ? '<div class="product-pieces__phone"><img src="/members-screens/1.8.0/workout.png" width="1320" height="2868" loading="lazy" decoding="async" alt="The member app showing the same day’s workout"></div>'
    : "";
  return `<figure class="product-pieces${phone ? " product-pieces--phone" : ""}"><div class="product-pieces__stage"><div class="product-pieces__grid">${images}</div>${device}</div><figcaption>${caption}</figcaption></figure>`;
}

// The member website's spot picker. Phones get the picker as it looks on a phone.
export const classMapMarkup = `<figure class="product-pieces"><div class="product-pieces__stage"><picture><source media="(max-width: 640px)" srcset="/product-pieces/class-map-phone.png" width="1098" height="2178"><img class="product-piece" src="/product-pieces/class-map.png" width="1428" height="1332" loading="lazy" decoding="async" alt="A class map with two rows of reformers and a row of spin bikes. Some spots are reserved, one bike is under maintenance and reformer R09 is chosen."></picture></div><figcaption>${caption}</figcaption></figure>`;
export const overviewPiecesMarkup = piecesMarkup(overview);
export const financialsPiecesMarkup = piecesMarkup(financials);
export const programPiecesMarkup = piecesMarkup(program);
export const programPiecesWithPhoneMarkup = piecesMarkup(program, true);
