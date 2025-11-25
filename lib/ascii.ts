import type { Blueprint } from "./generator";

const pad = (text: string, width: number) => {
  if (text.length > width) return text.slice(0, width);
  return text + " ".repeat(width - text.length);
};

const border = (width: number) => `╔${"═".repeat(width + 2)}╗`;
const footer = (width: number) => `╚${"═".repeat(width + 2)}╝`;
const row = (content: string, width: number) => `║ ${pad(content, width)} ║`;

const formatList = (items: string[], width: number) =>
  items.map(item => row(`• ${item}`, width));

export const renderAsciiBlueprint = (blueprint: Blueprint): string => {
  const width = 86;
  const lines: string[] = [];

  const section = (title: string, contentLines: string[]) => {
    lines.push(border(width));
    lines.push(row(title.toUpperCase(), width));
    lines.push(`║ ${"-".repeat(width)} ║`);
    lines.push(...contentLines);
    lines.push(footer(width));
    lines.push("");
  };

  const ms = blueprint.missionSummary;
  section("Mission Summary", [
    row(`Codename: ${ms.missionTitle}`, width),
    row(`Difficulty: ${ms.difficulty}`, width),
    row(`Time to First Dollar: ${ms.timeToFirstDollar}`, width),
    row(`Potential Income: ${ms.potentialIncome}`, width),
    row(`Investment: ${ms.investment}`, width),
    row(`North Star: ${ms.northStar}`, width),
    ...formatList(ms.requiredSkills.map(skill => `Skill: ${skill}`), width)
  ]);

  section("Difficulty • Time to First Dollar • Potential Income", [
    row(`${ms.difficulty} • ${ms.timeToFirstDollar} • ${ms.potentialIncome}`, width)
  ]);

  section("Skills • Investment", [
    row(`Skills: ${ms.requiredSkills.join(", ")}`, width),
    row(`Investment: ${ms.investment}`, width)
  ]);

  section("Step-By-Step Plan", blueprint.stepPlan.flatMap(step => [
    row(`${step.title}`, width),
    row(step.description, width),
    ...formatList(step.kpis.map(kpi => `KPI: ${kpi}`), width)
  ]));

  section("Generated Assets", blueprint.generatedAssets.flatMap(asset => [
    row(`${asset.type} :: ${asset.title}`, width),
    row(asset.summary, width),
    row(`KPI: ${asset.kpi}`, width),
    row(`Delivery: ${asset.delivery}`, width)
  ]));

  section("Automation Ideas (safe/manual)", blueprint.automationIdeas.flatMap(auto => [
    row(`${auto.name} [${auto.safety.toUpperCase()}]`, width),
    row(auto.description, width),
    row(`Dependency: ${auto.dependency}`, width)
  ]));

  section("Revenue Projections", blueprint.revenueProjections.flatMap(rev => [
    row(`${rev.stage} :: ${rev.timeline}`, width),
    row(`MRR: $${rev.mrr.toLocaleString()} | Stack: ${rev.stack}`, width),
    row(`Notes: ${rev.notes}`, width)
  ]));

  section("Quick Wins", blueprint.quickWins.map(win => `• ${win.title} | ${win.action} | ETA: ${win.eta}`));

  section("Scaling Path", blueprint.scalingPath.flatMap(phase => [
    row(phase.phase, width),
    row(phase.focus, width),
    ...formatList(phase.levers, width)
  ]));

  section("Progress Checklist", blueprint.progressChecklist.map(item => `(${item.status.toUpperCase()}) ${item.label}`));

  section("Mission Files", blueprint.signalIntel.map(intel => `INTEL: ${intel}`));

  section(
    "Modules (All Active)",
    blueprint.modules.map((module, index) => `${index + 1}. ${module.name} :: ${module.status} :: ${module.payload}`)
  );

  return lines.join("\n").trimEnd();
};
