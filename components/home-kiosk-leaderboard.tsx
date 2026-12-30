"use client";

import { useEffect, useRef, useState } from "react";

// Fictional attendance for the public preview. No connection to a gym or kiosk.
const podium = [
  ["Mia L.", 16], ["Theo B.", 15], ["Zara K.", 14],
] as const;
const standings = [
  ["Leo F.", 13], ["Eva S.", 12], ["Kai D.", 11], ["Amira P.", 10],
  ["Hugo W.", 9], ["Nina R.", 8], ["Otis B.", 7], ["Isla V.", 6],
] as const;

export function HomeKioskLeaderboard() {
  const list = useRef<HTMLOListElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const el = list.current;
    if (!el || paused || !("IntersectionObserver" in window)) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let frame = 0;
    let start = 0;
    let offset = 0;

    function advance(now: number) {
      if (!el) return;
      const end = el.scrollHeight - el.clientHeight;
      if (end <= 0) return;
      const top = offset + Math.max(0, now - start) * 0.018;
      if (top >= end + 36) {
        // Rest at the bottom for two seconds before starting a new pass.
        el.scrollTop = offset = 0;
        start = now + 1800;
      } else {
        el.scrollTop = Math.min(top, end);
      }
      frame = requestAnimationFrame(advance);
    }

    function sync() {
      cancelAnimationFrame(frame);
      if (!el || reduced.matches || !visible) return;
      offset = el.scrollTop;
      start = performance.now() + (offset ? 0 : 1800);
      frame = requestAnimationFrame(advance);
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(el);
    reduced.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", sync);
      cancelAnimationFrame(frame);
    };
  }, [paused]);

  const pause = () => setPaused(true);
  return (
    <aside className="kiosk-board" id="kiosk-leaderboard" aria-labelledby="kiosk-title">
      <div className="kiosk-board__header">
        <div>
          <span className="mono">This month · Sample data</span>
          <h3 id="kiosk-title">Class leaderboard</h3>
        </div>
        <button type="button" onClick={() => setPaused(!paused)}
          aria-controls="kiosk-standings" aria-label={paused ? "Resume leaderboard scrolling" : "Pause leaderboard scrolling"}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d={paused ? "M4 2l10 6-10 6Z" : "M3 2h3.5v12H3zM9.5 2H13v12H9.5z"} />
          </svg>
        </button>
      </div>
      <ol className="kiosk-board__podium" aria-label="Top three">
        {podium.map(([name, count], i) => (
          <li key={name}>
            <span className="kiosk-board__ring">{i + 1}</span>
            <strong>{name}</strong>
            <small>{count} classes</small>
          </li>
        ))}
      </ol>
      <ol className="kiosk-board__list" id="kiosk-standings" aria-label="More places" start={4}
        tabIndex={0} ref={list} onFocus={pause} onPointerDown={pause} onWheel={pause}>
        {standings.map(([name, count], i) => (
          <li key={name}>
            <span className="mono">{i + 4}</span>
            <strong>{name}</strong>
            <span className="kiosk-board__bar" aria-hidden="true"><span style={{ width: `${count / podium[0][1] * 100}%` }} /></span>
            <small>{count} classes</small>
          </li>
        ))}
      </ol>
    </aside>
  );
}
