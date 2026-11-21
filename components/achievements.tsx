"use client";

import {
  CloudRainIcon,
  CrownIcon,
  KeyboardIcon,
  type LucideIcon,
  SparklesIcon,
  TrophyIcon,
  XIcon,
} from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** The Easter eggs that count toward "found them all". */
export const EGGS = [
  { id: "typer", label: "Found the game", icon: KeyboardIcon },
  { id: "hej", label: "Made it rain", icon: CloudRainIcon },
  { id: "glow", label: "Made it glow", icon: SparklesIcon },
] as const;

export type EggId = (typeof EGGS)[number]["id"];

const STORAGE_KEY = "withviktor:eggs";
const EVENT = "withviktor:egg";
const MADMAN_EVENT = "withviktor:madman";

/** Call from anywhere when a visitor discovers an Easter egg. */
export function foundEgg(id: EggId) {
  window.dispatchEvent(new CustomEvent(EVENT, { detail: id }));
}

/** Call when someone clicks the empty slot 100 times. */
export function unlockMadman() {
  window.dispatchEvent(new CustomEvent(MADMAN_EVENT));
}

type Saved = { found: EggId[]; complete: boolean };

function load(): Saved {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const saved = { found: [], complete: false, ...JSON.parse(raw) } as Saved;
      // Ignore secrets that no longer exist (e.g. the old "pixel" mode).
      saved.found = saved.found.filter((id) => EGGS.some((egg) => egg.id === id));
      return saved;
    }
  } catch {}
  return { found: [], complete: false };
}

function save(saved: Saved) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
  } catch {}
}

type Toast =
  | { kind: "progress"; id: number; egg: EggId; count: number }
  | { kind: "achievement"; id: number; title: string; body: string; icon: LucideIcon; found: EggId[] };

/** A rainbow app-icon badge, like the empty slot's magic. */
function Badge({ icon: Icon, small }: { icon: LucideIcon; small?: boolean }) {
  return (
    <span
      className={cn(
        "grid shrink-0 place-items-center bg-[linear-gradient(150deg,#ff9a5c,#ff5fa2_40%,#b06bff_70%,#5c8bff)] text-white shadow-[0_4px_14px_-4px_rgb(176_107_255/0.6)]",
        small ? "size-7 rounded-[8px]" : "size-12 rounded-[13px]",
      )}
    >
      <Icon className={small ? "size-4" : "size-6"} strokeWidth={2.25} />
    </span>
  );
}

export function Achievements() {
  const [toast, setToast] = useState<Toast | null>(null);
  const close = useCallback(() => setToast(null), []);

  useEffect(() => {
    const onEgg = (e: Event) => {
      const egg = (e as CustomEvent<EggId>).detail;
      const saved = load();
      if (saved.found.includes(egg)) return;
      saved.found.push(egg);
      const all = EGGS.every((x) => saved.found.includes(x.id));
      if (all && !saved.complete) {
        saved.complete = true;
        setToast({
          kind: "achievement",
          id: Date.now(),
          title: "Hej, you found them all",
          body: `All ${EGGS.length} secrets discovered. Thanks for poking around.`,
          icon: TrophyIcon,
          found: saved.found,
        });
      } else {
        setToast({ kind: "progress", id: Date.now(), egg, count: saved.found.length });
      }
      save(saved);
    };
    const onMadman = () =>
      setToast({
        kind: "achievement",
        id: Date.now(),
        title: "Absolute madman",
        body: "100 clicks on a box with nothing in it. Respect.",
        icon: CrownIcon,
        found: [],
      });

    window.addEventListener(EVENT, onEgg);
    window.addEventListener(MADMAN_EVENT, onMadman);
    return () => {
      window.removeEventListener(EVENT, onEgg);
      window.removeEventListener(MADMAN_EVENT, onMadman);
    };
  }, []);

  // Progress toasts disappear quickly; achievements stay a little longer.
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(close, toast.kind === "progress" ? 2800 : 9000);
    return () => clearTimeout(t);
  }, [toast, close]);

  if (!toast) return null;

  return createPortal(
    <div
      key={toast.id}
      role="status"
      aria-live="polite"
      className="achievement screen-scale fixed inset-x-0 bottom-6 z-[80] flex justify-center px-4"
    >
      <svg width="0" height="0" className="absolute" aria-hidden>
        <defs>
          <linearGradient id="achievement-stroke" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ff9a5c" />
            <stop offset="0.4" stopColor="#ff5fa2" />
            <stop offset="0.7" stopColor="#b06bff" />
            <stop offset="1" stopColor="#5c8bff" />
          </linearGradient>
        </defs>
      </svg>
      {toast.kind === "progress" ? (
        <div className="flex items-center gap-2.5 rounded-full border bg-popover py-1.5 pr-4 pl-1.5 text-sm shadow-lg/10">
          {(() => {
            const egg = EGGS.find((x) => x.id === toast.egg)!;
            return <Badge icon={egg.icon} small />;
          })()}
          <span className="font-medium text-foreground">Secret found</span>
          <span className="text-muted-foreground tabular-nums">
            {toast.count} of {EGGS.length}
          </span>
        </div>
      ) : (
        <div className="achievement-card relative w-full max-w-sm rounded-2xl bg-popover p-4 pr-11 shadow-xl/15">
          <div className="flex items-start gap-3.5">
            <Badge icon={toast.icon} />
            <div className="min-w-0">
              <p className="text-[11px] font-medium tracking-[0.08em] text-muted-foreground uppercase">
                Achievement unlocked
              </p>
              <p className="mt-0.5 text-[17px] font-semibold tracking-tight text-foreground">{toast.title}</p>
              <p className="mt-1 text-sm leading-snug text-muted-foreground">{toast.body}</p>
              {toast.found.length > 0 && (
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {EGGS.map(({ id, label, icon: Icon }) => (
                    <li
                      key={id}
                      className="inline-flex items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-xs text-foreground"
                    >
                      <Icon className="size-3" stroke="url(#achievement-stroke)" strokeWidth={2.5} />
                      {label}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Dismiss"
            className="absolute top-2.5 right-2.5 rounded-full text-muted-foreground"
            onClick={close}
          >
            <XIcon />
          </Button>
        </div>
      )}
    </div>,
    document.body,
  );
}
