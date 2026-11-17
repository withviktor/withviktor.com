"use client";

import { CrownIcon, type LucideIcon, SparklesIcon, TrophyIcon } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Achievements, foundEgg, unlockMadman } from "@/components/achievements";
import { Art } from "@/components/tiles";
import { site, type Tile } from "@/lib/site";

const SECRET = "hej";
const PIXEL_SECRET = "pixel";

const kinds: Tile["kind"][] = [
  "hej", "swift", "typescript", "react", "nextjs", "express", "trpc", "betterauth", "stripe", "railway",
  "claudecode", "codex", "mobbin", "wisprflow", "github", "instagram", "youtube", "linkedin", "x",
];

const COUNT = 30;
const SIZE = 40; // tile size in px
const DURATION = 5500; // ms before the tiles fade away

let greeted = false;

/** Easter egg #2: a hello for anyone who opens DevTools. */
function greet() {
  if (greeted) return;
  greeted = true;
  const big = "font: 600 28px/1.2 -apple-system, BlinkMacSystemFont, Inter, sans-serif; letter-spacing: -0.03em;";
  const body = "font: 400 13px/1.6 -apple-system, BlinkMacSystemFont, Inter, sans-serif; color: #888;";
  const hint = "font: 500 13px/1.6 -apple-system, BlinkMacSystemFont, Inter, sans-serif; color: #2c4be9;";
  console.log("%cHej 👋", big);
  console.log(
    `%cI'm ${site.name}, a software engineer building Hej Studio and my own apps.\nLike poking around? Say hi: ${site.email}`,
    body,
  );
  console.log(`%cPsst… close DevTools and type "${SECRET}" anywhere on the page. Then try "${PIXEL_SECRET}".\nAnd that empty slot? Click it. A lot.\n4 secrets in total. Find them all.`, hint);
}

/** Loads Hej Pixel ahead of time, so switching modes never waits on the network. */
function loadPixelFont() {
  const family = getComputedStyle(document.documentElement).getPropertyValue("--font-pixel").trim();
  return family ? document.fonts.load(`16px ${family}`).catch(() => undefined) : Promise.resolve();
}

/** Easter egg #3: type "pixel" to flip the site into a pixel-art look (and again to flip back). */
async function togglePixelMode() {
  const root = document.documentElement;
  const turnOn = !root.classList.contains("pixel");
  if (turnOn) {
    await loadPixelFont();
    foundEgg("pixel");
  }

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    root.classList.toggle("pixel", turnOn);
  } else {
    // A quick blue pixel flash covers the switch.
    const wipe = document.createElement("div");
    wipe.className = "pixel-wipe";
    wipe.setAttribute("aria-hidden", "true");
    document.body.appendChild(wipe);
    setTimeout(() => root.classList.toggle("pixel", turnOn), 160);
    setTimeout(() => wipe.remove(), 480);
  }

  console.log(
    `%c${turnOn ? 'PIXEL MODE ON. Type "pixel" again to go back.' : "Back to HD."}`,
    "font: 600 13px/1.6 monospace; color: #2c4be9;",
  );
}

/** Easter egg #4: click the empty "next app" slot five times and everything glows. */
const GLOW_CLICKS = 5;
const GLOW_GAP = 900; // ms allowed between clicks
const GLOW_FOR = 9000; // ms the glow lasts
const MADMAN_CLICKS = 100;
let glowTimer: ReturnType<typeof setTimeout> | undefined;

type Caption = { text: string; icon?: LucideIcon };

function caption(n: number): Caption | null {
  const steps = ["hm?", "again?", "something's stirring…", "almost…"];
  if (n <= steps.length) return { text: steps[n - 1] };
  if (n === 5) return { text: "magic", icon: SparklesIcon };
  if (n === 10) return { text: "10! you ok?" };
  if (n === 15) return { text: "this is a lot of clicks" };
  if (n === 20) return { text: "click champion", icon: TrophyIcon };
  if (n === 50) return { text: "halfway to… something?" };
  if (n === 90) return { text: "it's coming" };
  if (n === 99) return { text: "one more…" };
  if (n === MADMAN_CLICKS) return { text: "absolute madman", icon: CrownIcon };
  if (n > 20 && n % 5 === 0) return { text: `${n}. respect.` };
  return n < 10 ? { text: "it's already magic" } : null;
}

type Pop = { id: number; n: number; x: number; y: number; dx: number };

/** The "×n" pill that floats up out of the slot. One at a time, so it stays readable. */
function ClickPop({ pop, onDone }: { pop: Pop; onDone: () => void }) {
  const note = caption(pop.n);
  const Icon = note?.icon;
  return createPortal(
    <div
      aria-hidden
      className="click-pop"
      style={{ left: pop.x, top: pop.y, "--dx": `${pop.dx}px` } as React.CSSProperties}
      onAnimationEnd={onDone}
    >
      <b>×{pop.n}</b>
      {note && (
        <span className="inline-flex items-center gap-1">
          {Icon && <Icon className="size-3.5" stroke="url(#magic-stroke)" strokeWidth={2.25} />}
          {note.text}
        </span>
      )}
    </div>,
    document.body,
  );
}

type Burst = { id: number; x: number; y: number };

const BURST_COLORS = ["#ff9a5c", "#ff5fa2", "#b06bff", "#5c8bff", "#3fe0ff", "#ffd36b"];

/** The 100-click payoff: sparkles explode out of the slot while an aurora washes over the page. */
function SparkleBurst({ burst, onDone }: { burst: Burst; onDone: () => void }) {
  const [sparks] = useState(() =>
    Array.from({ length: 56 }, (_, i) => {
      const angle = (i / 56) * Math.PI * 2 + Math.random() * 0.4;
      const dist = 110 + Math.random() * 360;
      return {
        id: i,
        tx: Math.cos(angle) * dist,
        ty: Math.sin(angle) * dist - 40,
        r: Math.round((Math.random() - 0.5) * 540),
        s: 0.5 + Math.random() * 1.1,
        d: 1.1 + Math.random() * 0.9,
        color: BURST_COLORS[i % BURST_COLORS.length],
      };
    }),
  );

  useEffect(() => {
    const t = setTimeout(onDone, 3200);
    return () => clearTimeout(t);
  }, [onDone]);

  return createPortal(
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[65] overflow-hidden">
      <div className="aurora" style={{ "--x": `${burst.x}px`, "--y": `${burst.y}px` } as React.CSSProperties} />
      {sparks.map((p) => (
        <SparklesIcon
          key={p.id}
          className="spark absolute size-5"
          style={
            {
              left: burst.x,
              top: burst.y,
              color: p.color,
              "--tx": `${p.tx}px`,
              "--ty": `${p.ty}px`,
              "--r": `${p.r}deg`,
              "--s": p.s,
              animationDuration: `${p.d}s`,
            } as React.CSSProperties
          }
          fill="currentColor"
          strokeWidth={1.5}
        />
      ))}
    </div>,
    document.body,
  );
}

function startGlow() {
  const root = document.documentElement;
  if (!root.classList.contains("glow")) foundEgg("glow");
  root.classList.add("glow");
  clearTimeout(glowTimer);
  glowTimer = setTimeout(() => root.classList.remove("glow"), GLOW_FOR);
}

type Body = { el: HTMLDivElement | null; x: number; y: number; vx: number; vy: number; r: number; vr: number };

/** Easter egg #1: type "hej" and the logos rain down and bounce. */
function LogoRain({ onDone }: { onDone: () => void }) {
  const bodies = useRef<Body[]>([]);
  const [fading, setFading] = useState(false);
  const [items] = useState(() =>
    Array.from({ length: COUNT }, (_, i) => ({ id: i, kind: kinds[i % kinds.length] })),
  );

  useEffect(() => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    bodies.current.forEach((b, i) => {
      b.x = Math.random() * (w - SIZE);
      b.y = still ? h - SIZE - 8 - Math.random() * 60 : -SIZE - Math.random() * h * 0.9 - i * 6;
      b.vx = (Math.random() - 0.5) * 4;
      b.vy = Math.random() * 2;
      b.r = (Math.random() - 0.5) * 60;
      b.vr = (Math.random() - 0.5) * 8;
    });

    let frame = 0;
    let last = performance.now();
    const step = (now: number) => {
      const dt = Math.min((now - last) / 16.67, 3);
      last = now;
      for (const b of bodies.current) {
        if (!still) {
          b.vy += 0.45 * dt;
          b.x += b.vx * dt;
          b.y += b.vy * dt;
          b.r += b.vr * dt;
          const floor = h - SIZE - 8;
          if (b.y > floor) {
            b.y = floor;
            b.vy *= -0.5;
            b.vx *= 0.82;
            b.vr *= 0.7;
            if (Math.abs(b.vy) < 1) b.vy = 0;
          }
          if (b.x < 0 || b.x > w - SIZE) {
            b.x = Math.max(0, Math.min(w - SIZE, b.x));
            b.vx *= -0.6;
          }
        }
        if (b.el) b.el.style.transform = `translate3d(${b.x}px, ${b.y}px, 0) rotate(${b.r}deg)`;
      }
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);

    const fade = setTimeout(() => setFading(true), DURATION);
    const end = setTimeout(onDone, DURATION + 700);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(fade);
      clearTimeout(end);
    };
  }, [onDone]);

  return (
    <div
      aria-hidden
      data-easter-egg="logo-rain"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden transition-opacity duration-700"
      style={{ opacity: fading ? 0 : 1 }}
    >
      {items.map((item, i) => (
        <div
          key={item.id}
          ref={(el) => {
            bodies.current[i] ??= { el: null, x: 0, y: -100, vx: 0, vy: 0, r: 0, vr: 0 };
            bodies.current[i].el = el;
          }}
          className="absolute top-0 left-0 will-change-transform"
          style={{ transform: "translate3d(-100px, -100px, 0)" }}
        >
          <Art kind={item.kind} />
        </div>
      ))}
    </div>
  );
}

export function EasterEggs() {
  const [run, setRun] = useState(0);
  const [pop, setPop] = useState<Pop | null>(null);
  const [burst, setBurst] = useState<Burst | null>(null);
  const stop = useCallback(() => setRun(0), []);
  const clearBurst = useCallback(() => setBurst(null), []);
  const clearPop = useCallback(() => setPop(null), []);

  useEffect(() => {
    greet();
    let buffer = "";
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t?.closest("input, textarea, select, [contenteditable='true']")) return;
      if (e.metaKey || e.ctrlKey || e.altKey || e.key.length !== 1) return;
      buffer = (buffer + e.key.toLowerCase()).slice(-8);
      if (buffer.endsWith(SECRET)) {
        buffer = "";
        setRun((n) => n + 1);
        foundEgg("hej");
      } else if (buffer.endsWith(PIXEL_SECRET)) {
        buffer = "";
        togglePixelMode();
      }
    };
    let clicks = 0;
    let lastClick = 0;
    const onClick = (e: MouseEvent) => {
      const slot = (e.target as HTMLElement | null)?.closest(".magic-tile");
      if (!slot) return;
      const now = Date.now();
      clicks = now - lastClick < GLOW_GAP ? clicks + 1 : 1;
      lastClick = now;
      slot.classList.remove("magic-tap");
      void (slot as HTMLElement).offsetWidth; // restart the pulse animation
      slot.classList.add("magic-tap");
      const rect = slot.getBoundingClientRect();
      setPop({
        id: now,
        n: clicks,
        x: rect.left + rect.width / 2,
        y: rect.top - 4,
        dx: Math.round((Math.random() - 0.5) * 24),
      });
      if (clicks >= GLOW_CLICKS) startGlow(); // keeps glowing while the streak continues
      if (clicks === MADMAN_CLICKS) {
        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          setBurst({ id: now, x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
        }
        unlockMadman();
      }
    };

    // Warm up the pixel font once the page is idle.
    const idle = window.requestIdleCallback ?? ((cb: () => void) => setTimeout(cb, 1500));
    idle(() => void loadPixelFont());

    window.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <>
      {run > 0 && <LogoRain key={`rain-${run}`} onDone={stop} />}
      {pop && <ClickPop key={`pop-${pop.id}`} pop={pop} onDone={clearPop} />}
      {burst && <SparkleBurst key={`burst-${burst.id}`} burst={burst} onDone={clearBurst} />}
      <Achievements />
    </>
  );
}
