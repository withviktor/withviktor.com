"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogDescription,
  DialogHeader,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { foundEgg } from "@/components/achievements";
import { cn } from "@/lib/utils";

const snippets = [
  {
    lang: "Swift",
    code: `struct Greeting: View {
  var body: some View {
    Text("Hej, world!")
  }
}`,
  },
  {
    lang: "Supabase",
    code: `const { data } = await supabase
  .from("apps")
  .select("name")
  .eq("status", "shipped");`,
  },
  {
    lang: "Convex",
    code: `export const list = query({
  handler: async (ctx) => {
    return await ctx.db.query("apps").collect();
  },
});`,
  },
  {
    lang: "React",
    code: `function Hej({ name }: { name: string }) {
  return <p>Hej, {name}!</p>;
}`,
  },
];

function verdict(wpm: number) {
  if (wpm < 25) return "Warming up. Try another one.";
  if (wpm < 45) return "Solid. Ship it.";
  if (wpm < 65) return "Fast hands.";
  if (wpm < 85) return "Senior engineer energy.";
  return "Are you a compiler?";
}

/** Indentation that follows a newline at `index` in the code. */
function indentAfter(code: string, index: number) {
  return code.slice(index + 1).match(/^ */)?.[0] ?? "";
}

/** A random snippet index, never the same as `current`. */
function randomSnippet(current = -1) {
  if (snippets.length < 2) return 0;
  let next = current;
  while (next === current) next = Math.floor(Math.random() * snippets.length);
  return next;
}

export function CodeTyper({ children }: { children: React.ReactElement }) {
  const [round, setRound] = useState(0);
  const [typed, setTyped] = useState("");
  const [mistakes, setMistakes] = useState(0);
  const [keys, setKeys] = useState(0);
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [finishedAt, setFinishedAt] = useState<number | null>(null);
  const [now, setNow] = useState(0);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const snippet = snippets[round];
  const target = snippet.code;
  const done = finishedAt !== null;

  // Tick a clock while typing so the live speed updates.
  useEffect(() => {
    if (!startedAt || done) return;
    const id = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(id);
  }, [startedAt, done]);

  const elapsed = startedAt ? ((finishedAt ?? now) - startedAt) / 1000 : 0;
  const correct = [...typed].filter((c, i) => c === target[i]).length;
  const wpm = elapsed > 1 ? Math.round(correct / 5 / (elapsed / 60)) : 0;
  const accuracy = keys > 0 ? Math.round(((keys - mistakes) / keys) * 100) : 100;

  function reset(nextRound = round) {
    setRound(nextRound);
    setTyped("");
    setMistakes(0);
    setKeys(0);
    setStartedAt(null);
    setFinishedAt(null);
    inputRef.current?.focus();
  }

  function update(value: string) {
    if (done) return;
    value = value.slice(0, target.length);
    if (value.length > typed.length) {
      if (!startedAt) {
        setStartedAt(Date.now());
        setNow(Date.now());
      }
      const added = value.slice(typed.length);
      setKeys((k) => k + added.length);
      const wrong = [...added].filter((c, i) => c !== target[typed.length + i]).length;
      if (wrong) setMistakes((m) => m + wrong);
    }
    setTyped(value);
    if (value === target) setFinishedAt(Date.now());
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (done) {
      if (e.key === "Enter") {
        e.preventDefault();
        reset(randomSnippet(round));
      }
      return;
    }
    // Enter carries the indentation along, so nobody counts spaces.
    if (e.key === "Enter") {
      e.preventDefault();
      update(typed + "\n" + (target[typed.length] === "\n" ? indentAfter(target, typed.length) : ""));
    }
    if (e.key === "Tab") {
      e.preventDefault();
      update(typed + "  ");
    }
  }

  return (
    <Dialog
      onOpenChange={(open) => {
        if (!open) return;
        reset(randomSnippet());
        foundEgg("typer"); // finding the game is the secret
      }}
    >
      <DialogTrigger render={children} />
      <DialogPopup initialFocus={inputRef} className="screen-scale sm:max-w-xl">
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold tracking-tight">Type the code</DialogTitle>
          <DialogDescription>
            {snippet.lang} · {done ? "Done!" : startedAt ? "Keep going…" : "Start typing. The clock starts on your first key."}
          </DialogDescription>
        </DialogHeader>

        <div className="px-6 pb-6">
          <div
            onClick={() => inputRef.current?.focus()}
            className="relative cursor-text overflow-x-auto rounded-xl bg-muted/60 p-4 font-mono text-[13px] leading-6 sm:text-sm"
          >
            <pre className="whitespace-pre">
              {[...target].map((char, i) => {
                const state = i < typed.length ? (typed[i] === char ? "ok" : "bad") : i === typed.length ? "cursor" : "todo";
                return (
                  <span
                    key={i}
                    className={cn(
                      "transition-colors",
                      state === "ok" && "text-foreground",
                      state === "bad" && "rounded-[2px] bg-destructive/20 text-destructive-foreground",
                      (state === "todo" || state === "cursor") && "text-muted-foreground/50",
                      state === "cursor" &&
                        !done &&
                        "relative before:absolute before:inset-y-0.5 before:-left-px before:w-0.5 before:rounded-full before:bg-[#0071e3] before:animate-caret-blink",
                    )}
                  >
                    {char === "\n" ? (state === "bad" ? "↵\n" : "\n") : char}
                  </span>
                );
              })}
            </pre>
            <textarea
              ref={inputRef}
              value={typed}
              onChange={(e) => update(e.target.value)}
              onKeyDown={onKeyDown}
              aria-label="Type the code shown above"
              autoCapitalize="off"
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              className="absolute inset-0 resize-none opacity-0"
            />
          </div>

          <div className="mt-4 flex items-center justify-between gap-4 text-sm">
            <div className="flex gap-5 tabular-nums">
              <span>
                <span className="text-lg font-semibold text-foreground">{wpm}</span>{" "}
                <span className="text-muted-foreground">wpm</span>
              </span>
              <span>
                <span className="text-lg font-semibold text-foreground">{accuracy}%</span>{" "}
                <span className="text-muted-foreground">accuracy</span>
              </span>
            </div>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm" className="rounded-full" onClick={() => reset(round)}>
                Restart
              </Button>
              <Button size="sm" className="rounded-full" onClick={() => reset(randomSnippet(round))}>
                Next snippet
              </Button>
            </div>
          </div>

          {done && <p className="mt-4 text-[15px] text-foreground">{verdict(wpm)} <span className="text-muted-foreground">Press Enter for another.</span></p>}
        </div>
      </DialogPopup>
    </Dialog>
  );
}
