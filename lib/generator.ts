import dayjs from "dayjs";

export type UserProfile = {
  codename: string;
  capital: number;
  runwayMonths: number;
  hoursPerWeek: number;
  skills: string[];
  riskTolerance: "low" | "balanced" | "aggressive";
  focus: "content" | "automation" | "product" | "community";
  assets: string[];
};

export type Blueprint = {
  missionSummary: MissionSummary;
  stepPlan: PlanStep[];
  generatedAssets: GeneratedAsset[];
  automationIdeas: AutomationIdea[];
  revenueProjections: RevenueProjection[];
  quickWins: QuickWin[];
  scalingPath: ScalingPhase[];
  progressChecklist: ChecklistItem[];
  modules: ModuleStatus[];
  signalIntel: string[];
};

export type MissionSummary = {
  difficulty: "Low" | "Medium" | "High" | "Insane";
  timeToFirstDollar: string;
  potentialIncome: string;
  requiredSkills: string[];
  investment: string;
  missionTitle: string;
  northStar: string;
};

export type PlanStep = {
  title: string;
  description: string;
  kpis: string[];
};

export type GeneratedAsset = {
  type: string;
  title: string;
  summary: string;
  kpi: string;
  delivery: string;
};

export type AutomationIdea = {
  name: string;
  description: string;
  safety: "manual" | "semi" | "autopilot";
  dependency: string;
};

export type RevenueProjection = {
  stage: string;
  timeline: string;
  mrr: number;
  stack: string;
  notes: string;
};

export type QuickWin = {
  title: string;
  action: string;
  eta: string;
};

export type ScalingPhase = {
  phase: string;
  focus: string;
  levers: string[];
};

export type ChecklistItem = {
  label: string;
  status: "queued" | "active" | "done";
};

export type ModuleStatus = {
  name: string;
  status: "ONLINE" | "ARMING" | "IDLE";
  payload: string;
};

const difficultyMatrix = {
  low: ["Low", "Medium", "High"],
  balanced: ["Medium", "High", "Insane"],
  aggressive: ["High", "Insane", "Insane"]
} as const;

const focusStacks: Record<UserProfile["focus"], string[]> = {
  content: ["Notion", "Beehiiv", "Canva", "Descript"],
  automation: ["n8n", "Make", "Google Apps Script", "Supabase"],
  product: ["Next.js", "Stripe", "Supabase", "Zapier"],
  community: ["Circle", "Skool", "Discord", "Loom"]
};

const assetTemplates: GeneratedAsset[] = [
  {
    type: "SEO BLOG",
    title: "[Keyword] Cashflow Vault",
    summary: "2000-word long-form blueprint targeting bottom-funnel intent, embedded lead magnet, CTA stack.",
    kpi: "CTR > 7% | Opt-in > 4%",
    delivery: "Markdown + Notion publish in 48h"
  },
  {
    type: "YT MINI-DOC",
    title: "Passive Income Ops Room Tour",
    summary: "7-minute cinematic workflow breakdown with cuts to dashboards, voice-over from AI clone.",
    kpi: "Watch-through > 55%",
    delivery: "Script + Shotlist + Caption Pack"
  },
  {
    type: "PAID LEAD MAGNET",
    title: "Automation Starter Pack",
    summary: "14-page swipefile + SOP + templates for onboarding paid clients.",
    kpi: "Conversion > 3.2%",
    delivery: "Gumroad-ready zip"
  },
  {
    type: "NEWSLETTER SEQUENCE",
    title: "CapitalFlow 7-Day Accelerator",
    summary: "Drip-fed micro-missions delivering compounding wins and funnelling to flagship offer.",
    kpi: "Reply rate > 8%",
    delivery: "Beehiiv automation JSON"
  }
];

const automationBank: AutomationIdea[] = [
  {
    name: "Lead Intake Sentinel",
    description: "Google Forms intake pipes into Airtable, enriched with Clearbit, alerts dispatched to Discord.",
    safety: "semi",
    dependency: "Make Scenario"
  },
  {
    name: "Content Syndication Drone",
    description: "Repurpose YouTube scripts into LinkedIn carousel + Threads autopost with human approval queue.",
    safety: "manual",
    dependency: "Hypefury"
  },
  {
    name: "Revenue Pulse Monitor",
    description: "Daily Stripe + Gumroad scrape, compiles KPI digest with variance alerts.",
    safety: "autopilot",
    dependency: "n8n self-host"
  },
  {
    name: "Client Onboarding Warp Gate",
    description: "Triggers Notion workspace duplication, Loom welcome drop, Stripe invoice sync.",
    safety: "semi",
    dependency: "Zapier + Notion"
  }
];

const quickWinDeck: QuickWin[] = [
  {
    title: "Launch 48h Micro-offer",
    action: "Bundle existing templates + host on Gumroad with urgency countdown.",
    eta: "2 days"
  },
  {
    title: "Spin Up Authority Thread",
    action: "Ship a 10-part Twitter thread summarizing latest client case studies.",
    eta: "6 hours"
  },
  {
    title: "Deploy Capture Magnet",
    action: "Embed newsletter upgrade across top 3 blog posts with exit intent.",
    eta: "1 day"
  }
];

const scalingRoadmap: ScalingPhase[] = [
  {
    phase: "Phase I — Validation",
    focus: "Collect proof via micro-offers + case studies",
    levers: ["Record client ROI", "Lock flagship offer", "Seed testimonials"]
  },
  {
    phase: "Phase II — Amplify",
    focus: "Add distribution channels + automation safety nets",
    levers: ["Automate lead magnets", "Launch referral cell", "Build async course"]
  },
  {
    phase: "Phase III — Ownership",
    focus: "Migrate audience to owned community + spin up productized service",
    levers: ["Premium community gate", "Monthly live ops review", "Affiliate partner nodes"]
  }
];

const moduleMatrix: ModuleStatus[] = [
  {
    name: "Content Creation Engine",
    status: "ONLINE",
    payload: "Generates SEO silos, YT docs, short scripts"
  },
  {
    name: "Offer Lab",
    status: "ARMING",
    payload: "Crafts productized services + pricing ladders"
  },
  {
    name: "Automation Forge",
    status: "ONLINE",
    payload: "Builds safe SOP bots + manual approvals"
  },
  {
    name: "Revenue Ops Radar",
    status: "ONLINE",
    payload: "Signals KPI anomalies + churn alerts"
  }
];

const baseChecklist: ChecklistItem[] = [
  { label: "Define Tactical Persona", status: "done" },
  { label: "Assemble Offer Stack", status: "active" },
  { label: "Automate Intake & Delivery", status: "queued" },
  { label: "Deploy Growth Loops", status: "queued" }
];

const signalPhrases = [
  "Market chatter indicates rising demand for async implementation retainers.",
  "Competitor monitoring shows weak onboarding flows ripe for teardown posts.",
  "Ad inventory CPMs dropping — time window for paid amplification is open.",
  "Newsletter cross-promos available with aligned fintech creators this week."
];

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

const pick = <T,>(items: T[], count: number, seed: number) => {
  const pool = [...items];
  const output: T[] = [];
  let cursor = seed;
  while (output.length < count && pool.length) {
    cursor = (cursor * 9301 + 49297) % 233280;
    const index = cursor % pool.length;
    output.push(pool.splice(index, 1)[0]);
  }
  return output;
};

const hashProfile = (profile: UserProfile) => {
  const base = `${profile.codename}-${profile.capital}-${profile.hoursPerWeek}-${profile.skills.join("-")}-${profile.focus}`;
  let hash = 0;
  for (let i = 0; i < base.length; i += 1) {
    hash = (hash << 5) - hash + base.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash) + 1;
};

const resolveDifficulty = (profile: UserProfile): MissionSummary["difficulty"] => {
  const diffLevels = difficultyMatrix[profile.riskTolerance];
  if (profile.hoursPerWeek >= 25) return diffLevels[0];
  if (profile.hoursPerWeek >= 10) return diffLevels[1];
  return diffLevels[2];
};

const resolveIncomePotential = (profile: UserProfile) => {
  const leverage = profile.skills.length + profile.assets.length;
  const base = profile.capital / (profile.runwayMonths || 1);
  const score = clamp(leverage * 700 + base * 2 + profile.hoursPerWeek * 120, 4000, 28000);
  if (score < 5500) return "$2.5k - $4k MRR";
  if (score < 11000) return "$5k - $12k MRR";
  if (score < 17000) return "$12k - $25k MRR";
  return "$25k+ MRR";
};

const resolveTimeToFirstDollar = (profile: UserProfile): string => {
  if (profile.capital >= 5000 && profile.hoursPerWeek >= 20) return "7 days";
  if (profile.hoursPerWeek >= 15) return "14 days";
  if (profile.hoursPerWeek >= 8) return "21 days";
  return "30 days";
};

const resolveInvestment = (profile: UserProfile) => {
  const stack = focusStacks[profile.focus];
  const recurring = profile.focus === "content" ? "$120/mo tools" : "$180/mo stack";
  return `${recurring} | Stack: ${stack.slice(0, 3).join(" • ")}`;
};

export const generateBlueprint = (profile: UserProfile): Blueprint => {
  const seed = hashProfile(profile);

  const missionSummary: MissionSummary = {
    difficulty: resolveDifficulty(profile),
    timeToFirstDollar: resolveTimeToFirstDollar(profile),
    potentialIncome: resolveIncomePotential(profile),
    requiredSkills: Array.from(new Set([...profile.skills, "Systems Ops", "Distribution"])).slice(0, 5),
    investment: resolveInvestment(profile),
    missionTitle: `${profile.codename.toUpperCase()} PASSIVE INCOME OS`,
    northStar: `Stack parallel revenue rails optimized for ${profile.focus} focus.`
  };

  const stepPlan: PlanStep[] = [
    {
      title: "Scan & Asset Audit",
      description: "Index current offers, traffic sources, and leverage to detect monetizable gaps.",
      kpis: ["Pipeline leads", "Audience segments", "Existing automations"]
    },
    {
      title: "Offer Magnet Calibration",
      description: "Shape a rapid MVP aligning with your highest leverage skill to validate demand.",
      kpis: ["Landing page CTR", "Pre-sell commitments", "List growth"]
    },
    {
      title: "Automation Net",
      description: "Implement guard-railed automation to handle intake, fulfilment, and reporting.",
      kpis: ["Manual hours saved", "Error incidents", "Response latency"]
    },
    {
      title: "Distribution Surge",
      description: "Deploy content pods and partnership loops to amplify reach and capture recurring dealflow.",
      kpis: ["Partnerships signed", "CAC", "Audience velocity"]
    }
  ];

  const generatedAssets = pick(assetTemplates, 3, seed).map((asset, idx) => ({
    ...asset,
    title: asset.title.replace("[Keyword]", profile.focus.toUpperCase()),
    summary: `${asset.summary} | Skill leverage: ${profile.skills[idx % profile.skills.length] || "Ops"}`
  }));

  const automationIdeas = pick(automationBank, 3, seed + 42).map(automation => ({
    ...automation,
    description: `${automation.description} Calibration: ${profile.assets[0] || "Add lead magnet"}.`
  }));

  const revenueProjections: RevenueProjection[] = [
    {
      stage: "Validation",
      timeline: `${resolveTimeToFirstDollar(profile)} launch`,
      mrr: clamp(Math.round(profile.capital / 2 + profile.hoursPerWeek * 150), 1500, 8000),
      stack: focusStacks[profile.focus].slice(0, 3).join(" → "),
      notes: "Micro-offer + tripwire upsell"
    },
    {
      stage: "Stabilize",
      timeline: `${dayjs().add(3, "month").format("MMM YYYY")}`,
      mrr: clamp(Math.round(profile.hoursPerWeek * 260 + profile.capital * 0.2), 4000, 15000),
      stack: `${focusStacks[profile.focus][0]} + CRM + Affiliate cell`,
      notes: "Introduce mid-ticket implementation"
    },
    {
      stage: "Scale",
      timeline: `${dayjs().add(7, "month").format("MMM YYYY")}`,
      mrr: clamp(Math.round(profile.hoursPerWeek * 400 + profile.capital * 0.35), 12000, 35000),
      stack: "Community hub + evergreen webinar",
      notes: "Automate onboarding + add licensing"
    }
  ];

  const quickWins = pick(quickWinDeck, 2, seed + 11);

  const scalingPath = scalingRoadmap;

  const progressChecklist = baseChecklist.map((item, idx) => {
    if (idx === 1 && profile.assets.length > 1) return { ...item, status: "done" as const };
    if (idx === 2 && profile.hoursPerWeek >= 15) return { ...item, status: "active" as const };
    return item;
  });

  const modules = moduleMatrix.map(module =>
    module.name === "Content Creation Engine"
      ? { ...module, status: "ONLINE" as const }
      : module
  );

  const signalIntel = pick(signalPhrases, 2, seed + 7);

  return {
    missionSummary,
    stepPlan,
    generatedAssets,
    automationIdeas,
    revenueProjections,
    quickWins,
    scalingPath,
    progressChecklist,
    modules,
    signalIntel
  };
};
