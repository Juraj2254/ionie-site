"use client";
// Construct Design · work-rows. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=work-rows

/**
 * WORK ROWS
 *
 * A studio's "Our Work" list as full-width bands of flat colour: each row a client, a short dash, the
 * discipline and a small white arrow pill, under a serif heading with a diagonal arrow. One row is always
 * open: the bands below it slide down to uncover a line about the project and its year, and its pill
 * turns ink, the arrow tipping up to the corner. Point at a row and it opens; tap the pill and it nudges
 * and calls back. Left alone it opens the rows one by one. Taken from the Marigold app's work screen.
 *
 * The rows never change height: each band is drawn tall, stacked so the band below covers the one above,
 * and opening a row only moves the bands under it with transform. Up to 420px wide; best with 3 to 5 rows.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <WorkRows onSelect={(i, item) => router.push(`/work/${i}`)} />
 *   <WorkRows palette="sea" pill="#111111" names="serif" title="Selected work" />
 *
 * Props
 *   items        the rows: name, discipline, line, year,          four invented clients
 *                color (optional, else the palette's)
 *   title        the heading                                       "Our Work"
 *   palette      the row colours: "marigold" | "sea" | "dusk"      "marigold"
 *   pill         the arrow pill's colour (ink picked to read)      "#ffffff"
 *   names        the face of the client names: "sans" | "serif"    "sans"
 *   defaultOpen  the row open at first                             0
 *   autoplay     opens the next row by itself while untouched      true
 *   interval     ms between autoplay steps (at least 1400)         2600
 *   sound        a soft tick on each open (only after a click)     true
 *   onSelect     called with the index and item when a pill        none
 *                is pressed
 *
 * Keys: each row is a button; Up and Down move between rows and open them, Enter or Space presses the pill.
 * Reduced motion: no autoplay, rows open without sliding.
 */
import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as RKeyboardEvent } from "react";

export type WorkItem = { name: string; discipline: string; line: string; year: string; color?: string };
export type WorkRowsProps = {
  items?: WorkItem[];
  title?: string;
  palette?: "marigold" | "sea" | "dusk";
  pill?: string;
  names?: "sans" | "serif";
  defaultOpen?: number;
  autoplay?: boolean;
  interval?: number;
  sound?: boolean;
  fullWidth?: boolean;
  onSelect?: (index: number, item: WorkItem) => void;
  onOpenChange?: (index: number, item: WorkItem) => void;
};

const ITEMS: WorkItem[] = [
  { name: "Fernhall.Co", discipline: "Product, UX", line: "A web app for a UK lettings firm: 40 screens, one week.", year: "2026" },
  { name: "Quillo.Com", discipline: "Frontend", line: "A booking front end for a Lisbon clinic, built to load in a second.", year: "2025" },
  { name: "Tamber.Com", discipline: "Branding, UX", line: "A warm identity and shop for a Berlin coffee roaster.", year: "2025" },
  { name: "Nookstudio.Io", discipline: "Web Design", line: "A quiet portfolio site for an Oslo architect.", year: "2024" },
];
const PALETTES: Record<NonNullable<WorkRowsProps["palette"]>, string[]> = {
  marigold: ["#E6E4E0", "#FFCE31", "#FF6832", "#FDE8CF", "#F3D95E"],
  sea: ["#DCE6E2", "#8FCBBD", "#2F6F73", "#F1ECE1", "#BFD8CF"],
  dusk: ["#ECE4EE", "#C9B6E4", "#5B3B8C", "#F6E5D8", "#E3A6A0"],
};
const HEAD = 58;
const OPEN = 62;

function inkOn(hex: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return "#111111";
  const n = parseInt(m[1], 16);
  const lin = (c: number) => {
    const v = c / 255;
    return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  };
  const L = 0.2126 * lin((n >> 16) & 255) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);
  return L > 0.22 ? "#111111" : "#ffffff";
}

export default function WorkRows({
  items = ITEMS,
  title = "Our Work",
  palette = "marigold",
  pill = "#ffffff",
  names = "sans",
  defaultOpen = 0,
  autoplay = true,
  interval = 2600,
  sound = true,
  fullWidth = false,
  onSelect,
  onOpenChange,
}: WorkRowsProps) {
  const rows = items.slice(0, 6);
  const n = Math.max(1, rows.length);
  const rowH = n <= 4 ? 48 : 42;
  const [open, setOpen] = useState(() => Math.min(n - 1, Math.max(0, defaultOpen)));
  const [nudge, setNudge] = useState({ i: -1, k: 0 });
  const openRef = useRef(open);
  openRef.current = open;
  const rootRef = useRef<HTMLDivElement>(null);
  const btns = useRef<(HTMLButtonElement | null)[]>([]);
  const touched = useRef(-1e9);
  const inside = useRef(false);
  const audio = useRef<AudioContext | null>(null);
  const live = useRef({ sound, onSelect, onOpenChange });
  live.current = { sound, onSelect, onOpenChange };

  const tick = useCallback((f: number) => {
    if (!live.current.sound) return;
    try {
      if (document.documentElement.dataset.cdMute === "1") return;
      const ua = (navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }).userActivation;
      if (ua && !ua.hasBeenActive) return;
      const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      const ctx = audio.current ?? (audio.current = new AC());
      if (ctx.state === "suspended") void ctx.resume();
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      const t = ctx.currentTime;
      o.type = "triangle";
      o.frequency.setValueAtTime(f, t);
      o.frequency.exponentialRampToValueAtTime(f * 0.6, t + 0.045);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.045, t + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
      o.connect(g);
      g.connect(ctx.destination);
      o.start(t);
      o.stop(t + 0.06);
    } catch {
      /* silent */
    }
  }, []);
  useEffect(() => () => void audio.current?.close().catch(() => {}), []);

  const openRow = useCallback(
    (i: number, user: boolean) => {
      if (user) touched.current = performance.now();
      if (i === openRef.current) return;
      tick(620 + i * 80);
      setOpen(i);
      if (rows[i]) live.current.onOpenChange?.(i, rows[i]);
    },
    [tick, rows],
  );
  const press = (i: number) => {
    touched.current = performance.now();
    tick(900);
    setOpen(i);
    setNudge((v) => ({ i, k: v.k + 1 }));
    live.current.onSelect?.(i, rows[i]);
  };

  /* autoplay: only while on screen, visible, untouched for 6 s, and not pointed at */
  useEffect(() => {
    if (!autoplay || n < 2) return;
    const el = rootRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let seen = true;
    const io = new IntersectionObserver(([e]) => (seen = e.isIntersecting));
    io.observe(el);
    const id = window.setInterval(() => {
      if (!seen || document.hidden || inside.current) return;
      if (performance.now() - touched.current < 6000) return;
      const next = (openRef.current + 1) % n;
      setOpen(next);
      setNudge((v) => ({ i: next, k: v.k + 1 }));
    }, Math.max(1400, interval));
    return () => {
      io.disconnect();
      window.clearInterval(id);
    };
  }, [autoplay, interval, n]);

  const onKey = (i: number) => (e: RKeyboardEvent<HTMLButtonElement>) => {
    const map: Record<string, number> = { ArrowDown: Math.min(n - 1, i + 1), ArrowUp: Math.max(0, i - 1), Home: 0, End: n - 1 };
    if (!(e.key in map)) return;
    e.preventDefault();
    const j = map[e.key];
    btns.current[j]?.focus();
    openRow(j, true);
  };

  const colors = PALETTES[palette] ?? PALETTES.marigold;
  const height = HEAD + n * rowH + OPEN;
  const pillInk = inkOn(pill);

  return (
    <div
      ref={rootRef}
      className={`wkr-root wkr-${names}${fullWidth ? " wkr-full" : ""}`}
      style={{ height, "--rh": `${rowH}px`, "--open": `${OPEN}px`, "--pill": pill, "--pill-ink": pillInk } as CSSProperties}
      onPointerEnter={() => (inside.current = true)}
      onPointerLeave={() => (inside.current = false)}
    >
      <style>{CSS}</style>
      <div className="wkr-head">
        <span>{title}</span>
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden>
          <path d="M3 21L21 3M6.5 3H21v14.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      </div>
      <ul className="wkr-list" role="list">
        {rows.map((it, i) => {
          const bg = it.color ?? colors[i % colors.length];
          const y = HEAD + i * rowH + (i > open ? OPEN : 0);
          const on = i === open;
          return (
            <li key={`${it.name}-${i}`} className="wkr-row" data-on={on ? "1" : "0"} style={{ transform: `translate3d(0,${y}px,0)`, zIndex: i + 1, background: bg, color: inkOn(bg) }}>
              <button
                ref={(b) => {
                  btns.current[i] = b;
                }}
                type="button"
                className="wkr-band"
                aria-expanded={on}
                aria-label={`${it.name}, ${it.discipline}`}
                onPointerEnter={(e) => e.pointerType === "mouse" && openRow(i, true)}
                onFocus={() => openRow(i, true)}
                onClick={() => press(i)}
                onKeyDown={onKey(i)}
              >
                <span className="wkr-name">{it.name}</span>
                <i className="wkr-dash" aria-hidden />
                <span className="wkr-disc">{it.discipline}</span>
                <span className="wkr-pill" data-nudge={nudge.i === i ? String(nudge.k % 2) : undefined} aria-hidden>
                  <svg viewBox="0 0 22 14" width="19" height="12">
                    <path d="M1 7h19M14 1.2L20 7l-6 5.8" fill="none" stroke="currentColor" strokeWidth="1.7" />
                  </svg>
                </span>
              </button>
              <div className="wkr-more" aria-hidden={!on}>
                <p>{it.line}</p>
                <span>{it.year}</span>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

const EASE = "cubic-bezier(.2,.8,.2,1)";
const CSS = `
.wkr-root{position:relative;isolation:isolate;overflow:hidden;width:min(calc(100% - 24px),420px);max-height:calc(100% - 16px);border-radius:20px;background:#fff;color:#111;
  font-family:inherit;font-size:15px;line-height:1.25;-webkit-font-smoothing:antialiased;box-sizing:border-box;box-shadow:0 1px 0 rgba(255,255,255,.08),0 24px 60px rgba(0,0,0,.28);user-select:none;-webkit-user-select:none}
.wkr-root.wkr-full{width:100%;max-height:none;border-radius:4px;box-shadow:none}
.wkr-root.wkr-full .wkr-more p{max-width:52ch}
.wkr-root *,.wkr-root ::before,.wkr-root ::after{box-sizing:border-box}
.wkr-root :where(ul,li,p){margin:0;padding:0;list-style:none}
.wkr-head{position:absolute;left:20px;right:18px;top:0;height:${HEAD}px;display:flex;align-items:center;justify-content:space-between;font-family:ui-serif,"Iowan Old Style","Source Serif 4",Georgia,serif;font-size:25px;font-weight:500;letter-spacing:-.01em}
.wkr-head svg{display:block;flex:none}
.wkr-list{position:absolute;inset:0;pointer-events:none}
.wkr-row{position:absolute;left:0;right:0;top:0;height:calc(var(--rh) + var(--open) + 2px);pointer-events:auto;transition:transform .62s cubic-bezier(.3,1.08,.35,1);will-change:transform}
.wkr-band{all:unset;box-sizing:border-box;position:relative;display:flex;align-items:center;width:100%;height:var(--rh);padding:0 16px 0 20px;cursor:pointer;font:inherit;color:inherit}
.wkr-band:focus-visible{outline:2px solid currentColor;outline-offset:-4px;border-radius:6px}
.wkr-name{width:36%;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:15.5px;transition:transform .5s ${EASE}}
.wkr-serif .wkr-name{font-family:ui-serif,"Iowan Old Style","Source Serif 4",Georgia,serif;font-size:17px;font-weight:500}
.wkr-row[data-on="1"] .wkr-name{transform:translate3d(4px,0,0)}
.wkr-dash{flex:none;width:18px;height:1.3px;background:currentColor;margin:0 5% 0 2%}
.wkr-disc{flex:1;min-width:0;font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;opacity:.92}
.wkr-pill{flex:none;width:44px;height:26px;border-radius:13px;display:grid;place-items:center;position:relative;color:var(--pill-ink);background:var(--pill)}
.wkr-pill::before{content:"";position:absolute;inset:0;border-radius:inherit;background:var(--pill-ink);opacity:0;transition:opacity .35s ease}
.wkr-pill svg{position:relative;display:block;transition:transform .5s cubic-bezier(.3,1.4,.5,1),color .35s ease}
.wkr-row[data-on="1"] .wkr-pill::before{opacity:1}
.wkr-row[data-on="1"] .wkr-pill svg{color:var(--pill);transform:rotate(-45deg)}
.wkr-band:hover .wkr-pill svg{transform:translate3d(3px,0,0)}
.wkr-row[data-on="1"] .wkr-band:hover .wkr-pill svg{transform:rotate(-45deg) translate3d(2px,0,0)}
.wkr-pill[data-nudge="0"]{animation:wkr-nA .55s cubic-bezier(.3,1.4,.5,1)}
.wkr-pill[data-nudge="1"]{animation:wkr-nB .55s cubic-bezier(.3,1.4,.5,1)}
@keyframes wkr-nA{0%{transform:scale(.9)}45%{transform:translate3d(6px,0,0)}100%{transform:none}}
@keyframes wkr-nB{0%{transform:scale(.9)}45%{transform:translate3d(6px,0,0)}100%{transform:none}}
.wkr-more{position:absolute;left:20px;right:18px;top:var(--rh);height:var(--open);display:flex;align-items:flex-start;justify-content:space-between;gap:16px;padding-top:2px;
  opacity:0;transform:translate3d(0,-8px,0);transition:opacity .25s ease,transform .45s ${EASE}}
.wkr-row[data-on="1"] .wkr-more{opacity:1;transform:none;transition:opacity .45s ease .12s,transform .6s ${EASE} .08s}
.wkr-more p{font-family:ui-serif,"Iowan Old Style","Source Serif 4",Georgia,serif;font-size:14px;line-height:19px;max-width:270px}
.wkr-more span{font-size:11.5px;opacity:.75;padding-top:2px;font-variant-numeric:tabular-nums}
.wkr-more::after{content:"";position:absolute;left:0;right:0;bottom:12px;height:1px;background:currentColor;opacity:.16}
@media (prefers-reduced-motion:reduce){.wkr-root *{transition:none !important;animation:none !important}}
`;
