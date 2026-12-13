import { useEffect, useRef, useState } from "react";
import { enquiries } from "@/lib/enquiry-story";
import { useStoryPlayback } from "./use-story-playback";

export const duration = 14000;
const finish = 12500;
const clamp = (n: number) => Math.min(1, Math.max(0, n));

export const cues = {
  intake: 1000, route: 1930, compose: 2450, knowledge: 2810,
  draft: 3870, sent: 5180, search: 6130, offer: 7140,
  yes: 8840, booking: 9210, booked: 10600,
  followUp: 6550, recheck: 8040, unknown: 8610, review: 9370, handover: 10600,
};

// Measure the actual ports, including the stacked layout on small screens.
// Only the wire geometry needs updating on resize, never the playback clock.
function connect(board: HTMLElement, group: SVGGElement) {
  const line = group.querySelector<SVGPathElement>(".stream")!;
  const base = group.querySelector<SVGPathElement>(".wire")!;
  const dot = group.querySelector("circle")!;
  const arrivals = group.dataset.times!.split(",").filter(Boolean).map(Number);
  const returns = group.dataset.returns?.split(",").map(Number) ?? [];
  const travel = group.classList.contains("auxline") ? 420 : 520;
  let length = 0;

  function layout() {
    const mobile = window.matchMedia("(max-width: 760px)").matches;
    const vertical = group.dataset.axis === "down" || (mobile && group.dataset.axis === "auto");
    const origin = board.getBoundingClientRect();
    const from = mobile && group.dataset.mobileFrom || group.dataset.from;
    const port = (id: string | undefined) => board.querySelector('[data-port="' + id + '"]')!.getBoundingClientRect();
    const a = port(from);
    const b = port(group.dataset.to);
    const x = (vertical ? a.left + a.width / 2 : a.right) - origin.left;
    const y = (vertical ? a.bottom : a.top + a.height / 2) - origin.top;
    // Leave the centre of the channel free for the prospect on narrow screens.
    const inset = mobile && from === "intake" ? b.width * 0.28 : 0;
    const endX = (vertical ? b.left + b.width / 2 + inset : b.left) - origin.left;
    const endY = (vertical ? b.top : b.top + b.height / 2) - origin.top;
    const midX = (x + endX) / 2;
    const midY = (y + endY) / 2;
    const controls = vertical ? [x, midY, endX, midY] : [midX, y, midX, endY];
    const path = "M" + x + " " + y + " C" + [...controls, endX, endY].join(" ");
    base.setAttribute("d", path);
    line.setAttribute("d", path);
    length = line.getTotalLength();
  }

  function draw(ms: number) {
    const active = arrivals.length > 0 && ms > arrivals[0] - travel;
    line.style.opacity = active ? "0.83" : "0";
    const pass = arrivals.findIndex(t => ms <= t);
    const reverse = returns.includes(pass < 0 ? arrivals.length - 1 : pass);
    if (active) line.style.strokeDashoffset = String((reverse ? 1 : -1) * Math.min(ms, arrivals.at(-1)!) / 42);
    const moving = pass >= 0 && ms > arrivals[pass] - travel;
    dot.style.opacity = moving ? "1" : "0";
    if (moving) {
      const remaining = (arrivals[pass] - ms) / travel;
      const point = line.getPointAtLength(length * (reverse ? remaining : 1 - remaining));
      dot.setAttribute("transform", "translate(" + point.x + " " + point.y + ")");
    }
  }
  return { layout, draw };
}

// Keep per-frame SVG and opacity changes local to the diagram. React updates
// the story only when its source or playback controls change.
function prepare(board: HTMLElement) {
  const links = Array.from(board.querySelectorAll<SVGGElement>("g[data-from]"), g => connect(board, g));
  const nodes = Array.from(board.querySelectorAll<HTMLElement>("[data-lit]"), el => ({
    el, start: Number(el.dataset.lit), tile: el.querySelector<HTMLElement>(".plate"),
  }));
  const fades = Array.from(board.querySelectorAll<HTMLElement | SVGElement>("[data-in],[data-out]"), el => ({
    el, start: Number(el.dataset.in ?? -1000), end: Number(el.dataset.out ?? Infinity),
    quick: el.tagName === "SPAN", graphic: el instanceof SVGElement,
  }));
  return {
    layout() { links.forEach(link => link.layout()); },
    draw(ms: number) {
      for (const { el, start, tile } of nodes) {
        const age = ms - start;
        el.classList.toggle("lit", age >= 0);
        el.classList.toggle("pending", age < 0);
        el.classList.toggle("now", age >= 0 && age < 2100);
        if (tile) tile.style.transform = age > 0 && age < 480
          ? "scale(" + (1 + 0.055 * Math.sin(Math.PI * age / 480)) + ")" : "";
      }
      for (const { el, start, end, quick, graphic } of fades) {
        const opacity = clamp(Math.min((ms - start) / (quick ? 135 : 260), (end - ms) / (quick ? 105 : 245)));
        el.style.opacity = String(opacity);
        if (!graphic) el.style.transform = opacity === 1 ? "" : "translateY(" + (1 - opacity) * 7 + "px)";
      }
      links.forEach(link => link.draw(ms));
    },
  };
}

export function useEnquiryPlayback() {
  const { frame, paused, setPaused, running } = useStoryPlayback();
  const [source, setSource] = useState(0);
  const [reduced, setReduced] = useState(false);
  const elapsed = useRef(0);
  const draw = useRef<(ms: number) => void>(() => {});

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const board = frame.current!;
    const scene = prepare(board);
    const slider = board.querySelector("input")!;
    const clock = board.querySelector<HTMLElement>(".lead-clock")!;
    draw.current = ms => {
      scene.draw(ms);
      slider.value = String(ms);
      const seconds = Math.floor(ms / 1000);
      const stamp = "0:" + String(seconds).padStart(2, "0") + " / 0:14";
      if (clock.textContent !== stamp) {
        clock.textContent = stamp;
        slider.setAttribute("aria-valuetext", seconds + " of 14 seconds");
      }
    };
    const resize = () => {
      scene.layout();
      draw.current(reduced ? finish : elapsed.current);
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(board);
    return () => observer.disconnect();
  }, [frame, source, reduced]);

  useEffect(() => {
    if (!running || reduced) return;
    let id: number;
    let last = performance.now();
    const step = (now: number) => {
      elapsed.current += Math.max(0, Math.min(now - last, 100));
      last = now;
      if (elapsed.current >= duration) {
        elapsed.current = 0;
        setSource(index => (index + 1) % enquiries.length);
        return;
      }
      draw.current(elapsed.current);
      id = requestAnimationFrame(step);
    };
    id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  }, [running, reduced, source]);

  function select(index: number) {
    elapsed.current = 0;
    setSource(index);
    if (!reduced) {
      setPaused(false);
      draw.current(0);
    }
  }

  function seek(ms: number) {
    setPaused(true);
    elapsed.current = ms;
    draw.current(ms);
  }

  return { frame, source, select, seek, paused, setPaused, running: running && !reduced };
}
