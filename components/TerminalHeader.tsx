"use client";

import { useMemo } from "react";

const glitchChars = ["#", "$", "%", "&", "@", "*", "+", "=", "?", "!"];

const randomGlitches = () =>
  Array.from({ length: 8 }, () =>
    `${glitchChars[Math.floor(Math.random() * glitchChars.length)]}${glitchChars[Math.floor(Math.random() * glitchChars.length)]}`
  );

export function TerminalHeader({ codename }: { codename: string }) {
  const glitches = useMemo(() => randomGlitches(), []);

  return (
    <header className="relative overflow-hidden rounded-2xl border border-terminal-neon/30 bg-terminal-muted/40 p-8 shadow-glow">
      <div className="absolute inset-0 bg-gradient-to-br from-terminal-neon/10 via-transparent to-terminal-accent/10 opacity-60" />
      <div className="relative flex flex-col gap-4">
        <div className="flex items-center justify-between text-xs uppercase tracking-[0.35em] text-terminal-neon/70">
          <span>CapitalFlow ERP</span>
          <span>Passive Income OS</span>
        </div>
        <h1 className="text-4xl font-bold text-terminal-neon">
          {codename.toUpperCase() || "AGENT"}
          <span className="text-terminal-neon/60"> {"//"} </span>
          PARALLEL REVENUE OPS ROOM
        </h1>
        <p className="max-w-3xl text-sm text-terminal-text/75">
          Construct parallel income rails with ASCII dashboards, execution plans, and automation guardrails tuned for
          recurring revenue compounding.
        </p>
        <div className="grid grid-cols-2 gap-2 text-[0.7rem] uppercase text-terminal-neon/70 sm:grid-cols-4">
          {glitches.map((glyph, index) => (
            <div
              key={`glitch-${glyph}-${index}`}
              className="rounded border border-terminal-neon/20 bg-terminal-background/60 px-3 py-2 text-center"
            >
              {glyph} COMMS ONLINE
            </div>
          ))}
        </div>
      </div>
    </header>
  );
}
