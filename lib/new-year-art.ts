// New year artwork for the homepage offer: fireworks and "2027" with a weight
// plate for the zero. Decorative only. Take it out when the season changes.
type Burst = { x: number; y: number; r: number; rays: number; colour: string; delay: number };

const bursts: readonly Burst[] = [
  { x: 168, y: 112, r: 92, rays: 20, colour: "#f6cf7a", delay: 0 },
  { x: 402, y: 92, r: 78, rays: 18, colour: "#a9c0ff", delay: 1.1 },
  { x: 292, y: 62, r: 46, rays: 14, colour: "#fff1cf", delay: 2.1 },
  { x: 506, y: 196, r: 50, rays: 14, colour: "#f6cf7a", delay: 1.7 },
  { x: 58, y: 214, r: 44, rays: 12, colour: "#a9c0ff", delay: 2.6 },
];
const n = (value: number) => Number(value.toFixed(1));

function burst({ x, y, r, rays, colour, delay }: Burst): string {
  const marks = Array.from({ length: rays }, (_, i) => {
    const angle = (i / rays) * Math.PI * 2;
    const reach = i % 2 ? r * 0.72 : r;
    const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
    return `<path d="M${n(cos * reach * 0.34)} ${n(sin * reach * 0.34)}L${n(cos * reach * 0.86)} ${n(sin * reach * 0.86)}"/><circle cx="${n(cos * reach)}" cy="${n(sin * reach)}" r="${i % 2 ? 1.7 : 2.7}" fill="${colour}" stroke="none"/>`;
  }).join("");
  return `<g transform="translate(${x} ${y})"><g class="new-year-burst" style="animation-delay:${delay}s" stroke="${colour}" stroke-width="2" stroke-linecap="round">${marks}</g></g>`;
}

const sparkles = [[96, 48, 7], [236, 158, 5], [342, 150, 6], [470, 38, 6], [540, 96, 5], [24, 128, 5], [452, 262, 5]]
  .map(([x, y, s]) => `<path fill="#ffe7ae" d="M${x} ${y - s}q${s * 0.16} ${s * 0.84} ${s} ${s}q${-s * 0.84} ${s * 0.16} ${-s} ${s}q${-s * 0.16} ${-s * 0.84} ${-s} ${-s}q${s * 0.84} ${-s * 0.16} ${s} ${-s}z"/>`)
  .join("");

const plate = `<g transform="translate(214 312)"><circle r="63" fill="url(#ny-gold)"/><circle r="53" fill="none" stroke="#8a5a14" stroke-opacity=".5" stroke-width="3"/><circle r="29" fill="none" stroke="#8a5a14" stroke-opacity=".45" stroke-width="2.5"/>${[0, 120, 240].map(a => `<rect x="-13" y="-46" width="26" height="9" rx="4.5" fill="#0b1836" transform="rotate(${a})"/>`).join("")}<circle r="14" fill="#0b1836"/><path d="M-50 -30A58 58 0 0 1 -8 -57" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="4" stroke-linecap="round"/></g>`;

const digit = (x: number, value: string) => `<text x="${x}" y="371" text-anchor="middle">${value}</text>`;

export const newYearArtMarkup = `<svg viewBox="0 0 560 400" fill="none" focusable="false">
<defs><linearGradient id="ny-gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0c2"/><stop offset=".45" stop-color="#f2c25f"/><stop offset="1" stop-color="#b87a22"/></linearGradient></defs>
${bursts.map(burst).join("")}${sparkles}
<g fill="url(#ny-gold)" class="new-year-digits">${digit(97, "2")}${digit(331, "2")}${digit(440, "7")}</g>${plate}
</svg>`;
