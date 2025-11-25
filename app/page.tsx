"use client";

import { useMemo, useState } from "react";
import { TerminalHeader } from "../components/TerminalHeader";
import {
  generateBlueprint,
  type Blueprint,
  type UserProfile
} from "../lib/generator";
import { renderAsciiBlueprint } from "../lib/ascii";

const defaultProfile: UserProfile = {
  codename: "Atlas",
  capital: 3500,
  runwayMonths: 4,
  hoursPerWeek: 18,
  skills: ["Copywriting", "Automation", "Analytics"],
  riskTolerance: "balanced",
  focus: "content",
  assets: ["Notion templates", "Newsletter list"]
};

const riskLabels: Record<UserProfile["riskTolerance"], string> = {
  low: "Low",
  balanced: "Balanced",
  aggressive: "Aggressive"
};

const focusLabels: Record<UserProfile["focus"], string> = {
  content: "Content Engine",
  automation: "Automation Ops",
  product: "Digital Product",
  community: "Community Hub"
};

const statusColors: Record<string, string> = {
  done: "bg-terminal-neon/20 text-terminal-neon",
  active: "bg-terminal-accent/20 text-terminal-accent",
  queued: "bg-terminal-muted text-terminal-text/70"
};

export default function HomePage() {
  const [profile, setProfile] = useState<UserProfile>(defaultProfile);
  const initialBlueprint = useMemo(() => generateBlueprint(defaultProfile), []);
  const [blueprint, setBlueprint] = useState<Blueprint>(initialBlueprint);
  const [ascii, setAscii] = useState(() => renderAsciiBlueprint(initialBlueprint));

  const metrics = useMemo(
    () => [
      { label: "Difficulty", value: blueprint.missionSummary.difficulty },
      { label: "Time to First Dollar", value: blueprint.missionSummary.timeToFirstDollar },
      { label: "Potential Income", value: blueprint.missionSummary.potentialIncome },
      { label: "Monthly Investment", value: blueprint.missionSummary.investment }
    ],
    [blueprint]
  );

  const updateField = <K extends keyof UserProfile>(key: K, value: UserProfile[K]) => {
    setProfile(prev => ({ ...prev, [key]: value }));
  };

  const handleGenerate = () => {
    const fresh = generateBlueprint(profile);
    setBlueprint(fresh);
    setAscii(renderAsciiBlueprint(fresh));
  };

  return (
    <main className="mx-auto flex min-h-screen max-w-7xl flex-col gap-10 px-4 py-10 sm:px-8">
      <TerminalHeader codename={profile.codename} />

      <section className="grid gap-6 rounded-2xl border border-terminal-neon/20 bg-terminal-muted/30 p-6 shadow-glow lg:grid-cols-[360px,1fr]">
        <div className="space-y-5 border-terminal-neon/10 lg:border-r lg:pr-6">
          <div>
            <h2 className="text-sm uppercase tracking-[0.3em] text-terminal-neon/70">Profile Injection</h2>
            <p className="mt-2 text-xs text-terminal-text/70">
              Feed the Passive Income OS with your parameters. Values can be edited anytime; regenerate to refresh the
              mission files.
            </p>
          </div>
          <div className="space-y-4 text-sm">
            <label className="flex flex-col gap-2">
              <span className="text-xs uppercase text-terminal-neon/70">Codename</span>
              <input
                className="rounded border border-terminal-neon/30 bg-terminal-background px-3 py-2 text-terminal-text outline-none focus:border-terminal-neon"
                value={profile.codename}
                onChange={event => updateField("codename", event.target.value)}
              />
            </label>

            <div className="grid grid-cols-2 gap-3">
              <label className="flex flex-col gap-2">
                <span className="text-xs uppercase text-terminal-neon/70">Capital ($)</span>
                <input
                  type="number"
                  min={0}
                  className="rounded border border-terminal-neon/30 bg-terminal-background px-3 py-2 text-terminal-text outline-none focus:border-terminal-neon"
                  value={profile.capital}
                  onChange={event => updateField("capital", Number(event.target.value || 0))}
                />
              </label>
              <label className="flex flex-col gap-2">
                <span className="text-xs uppercase text-terminal-neon/70">Runway (months)</span>
                <input
                  type="number"
                  min={1}
                  className="rounded border border-terminal-neon/30 bg-terminal-background px-3 py-2 text-terminal-text outline-none focus:border-terminal-neon"
                  value={profile.runwayMonths}
                  onChange={event => updateField("runwayMonths", Number(event.target.value || 0))}
                />
              </label>
            </div>

            <label className="flex flex-col gap-2">
              <span className="text-xs uppercase text-terminal-neon/70">Hours / week</span>
              <input
                type="number"
                min={1}
                className="rounded border border-terminal-neon/30 bg-terminal-background px-3 py-2 text-terminal-text outline-none focus:border-terminal-neon"
                value={profile.hoursPerWeek}
                onChange={event => updateField("hoursPerWeek", Number(event.target.value || 0))}
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-xs uppercase text-terminal-neon/70">Skills (comma separated)</span>
              <input
                className="rounded border border-terminal-neon/30 bg-terminal-background px-3 py-2 text-terminal-text outline-none focus:border-terminal-neon"
                value={profile.skills.join(", ")}
                onChange={event =>
                  updateField(
                    "skills",
                    event.target.value
                      .split(",")
                      .map(skill => skill.trim())
                      .filter(Boolean)
                  )
                }
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-xs uppercase text-terminal-neon/70">Existing assets (comma separated)</span>
              <input
                className="rounded border border-terminal-neon/30 bg-terminal-background px-3 py-2 text-terminal-text outline-none focus:border-terminal-neon"
                value={profile.assets.join(", ")}
                onChange={event =>
                  updateField(
                    "assets",
                    event.target.value
                      .split(",")
                      .map(asset => asset.trim())
                      .filter(Boolean)
                  )
                }
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-xs uppercase text-terminal-neon/70">Risk tolerance</span>
              <select
                className="rounded border border-terminal-neon/30 bg-terminal-background px-3 py-2 text-terminal-text outline-none focus:border-terminal-neon"
                value={profile.riskTolerance}
                onChange={event => updateField("riskTolerance", event.target.value as UserProfile["riskTolerance"])}
              >
                {Object.entries(riskLabels).map(([value, label]) => (
                  <option key={value} value={value} className="bg-terminal-background">
                    {label}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-xs uppercase text-terminal-neon/70">Primary focus</span>
              <select
                className="rounded border border-terminal-neon/30 bg-terminal-background px-3 py-2 text-terminal-text outline-none focus:border-terminal-neon"
                value={profile.focus}
                onChange={event => updateField("focus", event.target.value as UserProfile["focus"])}
              >
                {Object.entries(focusLabels).map(([value, label]) => (
                  <option key={value} value={value} className="bg-terminal-background">
                    {label}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <button
            type="button"
            className="mt-4 w-full rounded border border-terminal-neon bg-terminal-neon/20 px-4 py-2 text-sm font-semibold text-terminal-neon shadow-glow transition hover:bg-terminal-neon/30"
            onClick={handleGenerate}
          >
            Generate Passive Income Blueprint
          </button>
        </div>

        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            {metrics.map(metric => (
              <div key={metric.label} className="rounded-xl border border-terminal-neon/20 bg-terminal-background/60 p-4">
                <p className="text-xs uppercase tracking-wider text-terminal-neon/70">{metric.label}</p>
                <p className="mt-2 text-lg font-semibold text-terminal-text">{metric.value}</p>
              </div>
            ))}
          </div>

          <div className="grid gap-5">
            <section className="rounded-xl border border-terminal-neon/20 bg-terminal-background/60 p-5">
              <h3 className="text-sm uppercase tracking-[0.3em] text-terminal-neon/60">Mission Summary</h3>
              <div className="mt-4 space-y-2 text-sm text-terminal-text/80">
                <p>
                  <span className="text-terminal-neon">Codename:</span> {blueprint.missionSummary.missionTitle}
                </p>
                <p>
                  <span className="text-terminal-neon">North Star:</span> {blueprint.missionSummary.northStar}
                </p>
                <p>
                  <span className="text-terminal-neon">Required Skills:</span> {blueprint.missionSummary.requiredSkills.join(", ")}
                </p>
              </div>
            </section>

            <section className="rounded-xl border border-terminal-neon/20 bg-terminal-background/60 p-5">
              <h3 className="text-sm uppercase tracking-[0.3em] text-terminal-neon/60">Step-By-Step Plan</h3>
              <div className="mt-4 grid gap-4 text-sm text-terminal-text/80">
                {blueprint.stepPlan.map(step => (
                  <div key={step.title} className="rounded border border-terminal-neon/10 bg-terminal-muted/40 p-4">
                    <h4 className="font-semibold text-terminal-text">{step.title}</h4>
                    <p className="mt-2 text-xs text-terminal-text/70">{step.description}</p>
                    <ul className="mt-3 space-y-1 text-xs text-terminal-neon/70">
                      {step.kpis.map(kpi => (
                        <li key={kpi}>KPI :: {kpi}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-xl border border-terminal-neon/20 bg-terminal-background/60 p-5">
              <h3 className="text-sm uppercase tracking-[0.3em] text-terminal-neon/60">Generated Assets</h3>
              <div className="mt-4 grid gap-4 text-sm text-terminal-text/80">
                {blueprint.generatedAssets.map(asset => (
                  <div key={asset.title} className="rounded border border-terminal-neon/10 bg-terminal-muted/40 p-4">
                    <div className="flex items-center justify-between text-xs uppercase text-terminal-neon/70">
                      <span>{asset.type}</span>
                      <span>{asset.kpi}</span>
                    </div>
                    <h4 className="mt-2 font-semibold text-terminal-text">{asset.title}</h4>
                    <p className="mt-2 text-xs text-terminal-text/70">{asset.summary}</p>
                    <p className="mt-3 text-xs text-terminal-neon/70">Delivery: {asset.delivery}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-xl border border-terminal-neon/20 bg-terminal-background/60 p-5">
              <h3 className="text-sm uppercase tracking-[0.3em] text-terminal-neon/60">Automation Ideas</h3>
              <div className="mt-4 grid gap-4 text-sm text-terminal-text/80">
                {blueprint.automationIdeas.map(automation => (
                  <div key={automation.name} className="rounded border border-terminal-neon/10 bg-terminal-muted/40 p-4">
                    <div className="flex items-center justify-between text-xs uppercase text-terminal-neon/70">
                      <span>{automation.name}</span>
                      <span>{automation.safety.toUpperCase()}</span>
                    </div>
                    <p className="mt-2 text-xs text-terminal-text/70">{automation.description}</p>
                    <p className="mt-3 text-xs text-terminal-neon/70">Dependency: {automation.dependency}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-xl border border-terminal-neon/20 bg-terminal-background/60 p-5">
              <h3 className="text-sm uppercase tracking-[0.3em] text-terminal-neon/60">Revenue Projections</h3>
              <div className="mt-4 grid gap-4 text-sm text-terminal-text/80">
                {blueprint.revenueProjections.map(revenue => (
                  <div key={revenue.stage} className="rounded border border-terminal-neon/10 bg-terminal-muted/40 p-4">
                    <div className="flex items-center justify-between text-xs uppercase text-terminal-neon/70">
                      <span>{revenue.stage}</span>
                      <span>{revenue.timeline}</span>
                    </div>
                    <p className="mt-2 text-xs text-terminal-text/70">
                      ${revenue.mrr.toLocaleString()} MRR // Stack: {revenue.stack}
                    </p>
                    <p className="mt-3 text-xs text-terminal-neon/70">{revenue.notes}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-xl border border-terminal-neon/20 bg-terminal-background/60 p-5">
              <h3 className="text-sm uppercase tracking-[0.3em] text-terminal-neon/60">Quick Wins</h3>
              <div className="mt-4 grid gap-4 text-sm text-terminal-text/80 sm:grid-cols-2">
                {blueprint.quickWins.map(win => (
                  <div key={win.title} className="rounded border border-terminal-neon/10 bg-terminal-muted/40 p-4">
                    <h4 className="font-semibold text-terminal-text">{win.title}</h4>
                    <p className="mt-2 text-xs text-terminal-text/70">{win.action}</p>
                    <p className="mt-3 text-xs text-terminal-neon/70">ETA: {win.eta}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-xl border border-terminal-neon/20 bg-terminal-background/60 p-5">
              <h3 className="text-sm uppercase tracking-[0.3em] text-terminal-neon/60">Scaling Path</h3>
              <div className="mt-4 grid gap-4 text-sm text-terminal-text/80">
                {blueprint.scalingPath.map(phase => (
                  <div key={phase.phase} className="rounded border border-terminal-neon/10 bg-terminal-muted/40 p-4">
                    <div className="text-xs uppercase text-terminal-neon/70">{phase.phase}</div>
                    <p className="mt-2 text-xs text-terminal-text/70">{phase.focus}</p>
                    <ul className="mt-3 space-y-1 text-xs text-terminal-neon/70">
                      {phase.levers.map(lever => (
                        <li key={lever}>{lever}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-xl border border-terminal-neon/20 bg-terminal-background/60 p-5">
              <h3 className="text-sm uppercase tracking-[0.3em] text-terminal-neon/60">Progress Checklist</h3>
              <div className="mt-4 grid gap-3 text-xs">
                {blueprint.progressChecklist.map(item => (
                  <div
                    key={item.label}
                    className={`flex items-center justify-between rounded px-3 py-2 uppercase ${statusColors[item.status]}`}
                  >
                    <span>{item.label}</span>
                    <span>{item.status}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-xl border border-terminal-neon/20 bg-terminal-background/60 p-5">
              <h3 className="text-sm uppercase tracking-[0.3em] text-terminal-neon/60">Mission Files</h3>
              <ul className="mt-4 space-y-2 text-xs text-terminal-text/70">
                {blueprint.signalIntel.map(intel => (
                  <li key={intel} className="rounded border border-terminal-neon/10 bg-terminal-muted/40 px-3 py-2">
                    {intel}
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-xl border border-terminal-neon/20 bg-terminal-background/60 p-5">
              <h3 className="text-sm uppercase tracking-[0.3em] text-terminal-neon/60">Modules // All Active</h3>
              <div className="mt-4 grid gap-3 text-xs text-terminal-text/80">
                {blueprint.modules.map((module, index) => (
                  <div key={module.name} className="rounded border border-terminal-neon/10 bg-terminal-muted/40 p-4">
                    <div className="flex items-center justify-between text-terminal-neon/70">
                      <span>
                        {index + 1}. {module.name}
                      </span>
                      <span>{module.status}</span>
                    </div>
                    <p className="mt-2 text-terminal-text/70">{module.payload}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-terminal-neon/30 bg-terminal-background/80 p-6 shadow-glow">
        <h2 className="text-sm uppercase tracking-[0.3em] text-terminal-neon/60">ASCII Deployment</h2>
        <p className="mt-2 text-xs text-terminal-text/70">
          Copy-ready ASCII dashboard with mission summary, KPIs, revenue projections, and automation schematics.
        </p>
        <pre className="mt-4 max-h-[540px] overflow-auto rounded-lg border border-terminal-neon/20 bg-black/40 p-4 text-[11px] leading-relaxed text-terminal-neon/80">{ascii}</pre>
      </section>
    </main>
  );
}
