import type { ContentTier } from "@/data/metadata-registry";
import { ROUTES, exploreQueryHref } from "@/lib/routes";

export type HubTier = ContentTier;

export interface HubItem {
  title: string;
  route: string;
  body: string;
  tier: HubTier;
  tags: string[];
}

export interface LadderNode {
  title: string;
  body: string;
  route?: string;
  tier: HubTier;
}

export interface LadderGraph {
  eyebrow: string;
  title: string;
  summary: string;
  nodes: LadderNode[];
}

export const PRIMARY_HUB_ITEMS: HubItem[] = [
  {
    title: "Home",
    route: ROUTES.home,
    body: "The landing threshold that orients the practitioner before deeper chambers open.",
    tier: "Core Spine",
    tags: ["landing", "orientation", "entry"],
  },
  {
    title: "Knowledge Roadmap",
    route: ROUTES.roadmap,
    body: "The main staged ascent from orientation to liberation.",
    tier: "Core Spine",
    tags: ["stages", "gross to subtle", "core path"],
  },
  {
    title: "Command Temple",
    route: ROUTES.commandTemple,
    body: "The living cockpit for readiness, practice, and safety.",
    tier: "Core Spine",
    tags: ["command", "safety", "practice"],
  },
  {
    title: "Glossary",
    route: ROUTES.glossary,
    body: "Unified reference room for terms, meanings, and stage anchors.",
    tier: "Core Spine",
    tags: ["reference", "glossary", "index"],
  },
];

export const SUPPORT_HUB_ITEMS: HubItem[] = [
  {
    title: "Human Architecture",
    route: ROUTES.humanArchitecture,
    body: "Koshas, prana, guna, antahkarana, and diagnostic structure.",
    tier: "Support System",
    tags: ["kosha", "prana", "mind"],
  },
  {
    title: "Inner Science",
    route: ROUTES.innerScience,
    body: "The subtle instrument map of body, breath, mind, and witness.",
    tier: "Support System",
    tags: ["instrument", "witness", "subtle body"],
  },
  {
    title: "Diagnostic Engine",
    route: ROUTES.diagnosticEngine,
    body: "Read the current state before choosing the next practice.",
    tier: "Support System",
    tags: ["diagnosis", "state", "next step"],
  },
  {
    title: "Prescription Engine",
    route: ROUTES.prescriptionEngine,
    body: "Turns diagnosis into the correct next step and dosage.",
    tier: "Support System",
    tags: ["dosage", "mapping", "practice"],
  },
  {
    title: "Evolution Engine",
    route: ROUTES.evolutionEngine,
    body: "Tracks seasons, plateaus, regressions, and long-term growth.",
    tier: "Support System",
    tags: ["evolution", "plateaus", "long-term"],
  },
  {
    title: "Constitution & Rhythm",
    route: ROUTES.constitution,
    body: "Prakriti, rhythm, agni, and ojas tune the dose of practice.",
    tier: "Support System",
    tags: ["prakriti", "rhythm", "constitution"],
  },
  {
    title: "Kundalini Process",
    route: ROUTES.kundaliniProcess,
    body: "Containment-first mapping of awakening and integration.",
    tier: "Advanced Intensifier",
    tags: ["kundalini", "containment", "shakti"],
  },
  {
    title: "Sahaja Stabilization",
    route: ROUTES.sahajaStabilization,
    body: "Turns realization into ordinary life through humility, service, and non-ownership.",
    tier: "Support System",
    tags: ["integration", "life", "service"],
  },
  {
    title: "Adhikara Readiness",
    route: ROUTES.adhikaraReadiness,
    body: "Match practice to actual readiness.",
    tier: "Support System",
    tags: ["readiness", "eligibility", "gating"],
  },
  {
    title: "Do Not Do",
    route: ROUTES.doNotDo,
    body: "Boundary markers around what should not be forced.",
    tier: "Support System",
    tags: ["safety", "boundaries", "stop"],
  },
  {
    title: "Tantra Clarity",
    route: ROUTES.tantraClarity,
    body: "Serious tantra, not fantasy, excess, or noise.",
    tier: "Support System",
    tags: ["tantra", "clarity", "discernment"],
  },
  {
    title: "Consciousness States",
    route: ROUTES.consciousnessStates,
    body: "Wake, dream, deep sleep, witness, and beyond.",
    tier: "Support System",
    tags: ["states", "witness", "turiya"],
  },
  {
    title: "Sacred Practice",
    route: ROUTES.sacredPractice,
    body: "Focused practice chamber for higher-intensity study.",
    tier: "Power Amplifier",
    tags: ["ritual", "devotion", "practice"],
  },
  {
    title: "Expanded Siddhi Catalogue",
    route: ROUTES.expandedSiddhiCatalogue,
    body: "A map, not a trophy shelf.",
    tier: "Support System",
    tags: ["siddhi", "map", "caution"],
  },
  {
    title: "Karma Map",
    route: ROUTES.karmaMap,
    body: "Action, consequence, purification, and release.",
    tier: "Support System",
    tags: ["karma", "action", "result"],
  },
  {
    title: "Guru Discernment",
    route: ROUTES.guruDiscernment,
    body: "How to read guidance wisely.",
    tier: "Advanced Intensifier",
    tags: ["guru", "discernment", "lineage"],
  },
  {
    title: "Daily Sadhana",
    route: ROUTES.dailySadhana,
    body: "A practical daily rhythm that keeps the path alive.",
    tier: "Power Amplifier",
    tags: ["daily", "rhythm", "abhyasa"],
  },
  {
    title: "River View",
    route: ROUTES.riverView,
    body: "A full-screen practice river that shows daily current and lifetime maturation together.",
    tier: "Support System",
    tags: ["river", "map", "integration"],
  },
  {
    title: "Relationship Graph",
    route: ROUTES.relationshipGraph,
    body: "The connected architecture of spine, amplifiers, intensifiers, and support rooms.",
    tier: "Support System",
    tags: ["graph", "relationships", "connections"],
  },
  {
    title: "Prana Vidya",
    route: ROUTES.pranaVidya,
    body: "The cartography of vital energy in the yogic system.",
    tier: "Support System",
    tags: ["prana", "vayu", "energy"],
  },
  {
    title: "Inner Ladder",
    route: ROUTES.innerLadder,
    body: "The deep ascent from grossness into subtle realization.",
    tier: "Core Spine",
    tags: ["ladder", "absorption", "sequence"],
  },
];

export const LADDERS: LadderGraph[] = [
  {
    eyebrow: "Core Spine",
    title: "The main doing-path",
    summary: "The route that actually carries transformation: stabilize conduct, body, prana, senses, concentration, and absorption.",
    nodes: [
      { title: "Right View", body: "See what must be purified before technique becomes meaningful.", route: ROUTES.roadmap, tier: "Core Spine" },
      { title: "Yama & Niyama", body: "Stop adding mud and establish clean inner climate.", route: ROUTES.roadmap, tier: "Core Spine" },
      { title: "Lifestyle & Shatkarma", body: "Stabilize the body-vessel and clear obstruction.", route: ROUTES.roadmap, tier: "Core Spine" },
      { title: "Asana & Pranayama", body: "Make body and breath steady enough for inward work.", route: ROUTES.roadmap, tier: "Core Spine" },
      { title: "Bandha & Mudra", body: "Contain, seal, and direct the current.", route: ROUTES.roadmap, tier: "Core Spine" },
      { title: "Pratyahara", body: "Withdraw the senses from compulsive outward feeding.", route: ROUTES.roadmap, tier: "Core Spine" },
      { title: "Dharana → Dhyana", body: "Hold one point until holding becomes continuous flow.", route: ROUTES.roadmap, tier: "Core Spine" },
      { title: "Samadhi → Integration", body: "Absorption matures into humble, living realization.", route: ROUTES.roadmap, tier: "Core Spine" },
    ],
  },
  {
    eyebrow: "Power Amplifiers",
    title: "Strong accelerators",
    summary: "Practices that sharpen the path without replacing the core spine.",
    nodes: [
      { title: "Mantra", body: "Collects attention and prana into one sacred current.", route: exploreQueryHref("mantra"), tier: "Power Amplifier" },
      { title: "Trataka", body: "Trains single-pointed gaze and sensory withdrawal.", route: exploreQueryHref("trataka"), tier: "Power Amplifier" },
      { title: "Nada", body: "Turns listening inward toward subtle sound-current.", route: exploreQueryHref("nada"), tier: "Power Amplifier" },
      { title: "Bhakti", body: "Softens ego so practice becomes more truthful.", route: exploreQueryHref("bhakti"), tier: "Power Amplifier" },
      { title: "Jnana", body: "Cuts misidentification through clear discernment.", route: exploreQueryHref("jnana"), tier: "Power Amplifier" },
    ],
  },
  {
    eyebrow: "Advanced Intensifiers",
    title: "High-potency technologies",
    summary: "Lineage-heavy practices that can be very powerful, but belong after readiness and guidance.",
    nodes: [
      { title: "Shambhavi", body: "A strong inward gaze bridge into concentration.", route: exploreQueryHref("shambhavi"), tier: "Advanced Intensifier" },
      { title: "Khechari", body: "A classic advanced mudra requiring careful handling.", route: exploreQueryHref("khechari"), tier: "Advanced Intensifier" },
      { title: "Maha Bandha", body: "A combined energetic intensifier within the bandha family.", route: exploreQueryHref("maha bandha"), tier: "Advanced Intensifier" },
      { title: "Maha Mudra", body: "An integrated pranic and meditative seal.", route: exploreQueryHref("maha mudra"), tier: "Advanced Intensifier" },
      { title: "Kundalini Process", body: "Powerful inner territory that demands containment-first understanding.", route: ROUTES.kundaliniProcess, tier: "Advanced Intensifier" },
    ],
  },
  {
    eyebrow: "Support System",
    title: "The surrounding ecosystem",
    summary: "The path stays alive when it is supported by diagnosis, daily rhythm, safety, and wise discernment.",
    nodes: [
      { title: "Diagnostic Engine", body: "Read the actual state before choosing the next step.", route: ROUTES.diagnosticEngine, tier: "Support System" },
      { title: "Prescription Engine", body: "Match practice to the bottleneck, not the fantasy.", route: ROUTES.prescriptionEngine, tier: "Support System" },
      { title: "Daily Sadhana", body: "Make the river clear through ordinary repetition.", route: ROUTES.dailySadhana, tier: "Support System" },
      { title: "Sahaja Stabilization", body: "Check whether realization survives relationships and duties.", route: ROUTES.sahajaStabilization, tier: "Support System" },
    ],
  },
];
