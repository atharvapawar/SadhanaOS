import type { ContentTier } from "@/data/metadata-registry";

export type PracticeRiverLayer = {
  title: string;
  tier: ContentTier;
  summary: string;
  dailyCurrent: string;
  lifetimeMaturation: string;
  kosha: string;
  element: string;
  boundary: string;
  links: string[];
};

export const PRACTICE_RIVER_PRINCIPLES = [
  {
    title: "One river, two horizons",
    body: "Daily practice is the current that can actually be done. Lifetime practice is the way that current becomes character, clarity, and realization over years.",
  },
  {
    title: "The spine carries the weight",
    body: "Core spine practices do the most load-bearing work: conduct, lifestyle, purification, posture, breath, withdrawal, concentration, meditation, and integration.",
  },
  {
    title: "Power amplifiers sharpen the current",
    body: "Mantra, trataka, nada, bhakti, and jnana do not replace the path; they intensify attention, devotion, and discernment so the core path becomes easier to sustain.",
  },
  {
    title: "Advanced intensifiers stay protected",
    body: "Shambhavi, khechari, maha mudra, maha bandha, and kriya-style methods belong to mature practice, not casual curiosity.",
  },
] as const;

export const PRACTICE_RIVER_LAYERS: PracticeRiverLayer[] = [
  {
    title: "Core Spine",
    tier: "Core Spine",
    summary: "The transformation engine that must remain simple enough to repeat every day.",
    dailyCurrent: "One honest correction in conduct, one stable seat, one calm breath, one period of inward attention, and one clean act of service.",
    lifetimeMaturation: "Over years, the body steadies, prana smooths, attention becomes reliable, and realization begins to enter ordinary speech and action.",
    kosha: "Annamaya → Pranamaya → Manomaya → Vijnanamaya",
    element: "Earth → Water → Fire → Air",
    boundary: "If the core spine is weak, everything else becomes decoration or strain.",
    links: ["Yama", "Niyama", "Lifestyle", "Shatkarma", "Asana", "Pranayama", "Pratyahara", "Dharana", "Dhyana", "Samadhi"],
  },
  {
    title: "Power Amplifiers",
    tier: "Power Amplifier",
    summary: "Strong helpers that make the river move faster without replacing the riverbed.",
    dailyCurrent: "Short mantra, simple trataka, inward listening, devotional remembrance, and contemplative inquiry as appropriate.",
    lifetimeMaturation: "They deepen steadiness, devotion, and clarity so the core spine can be lived with less friction and more sincerity.",
    kosha: "Manomaya → Vijnanamaya",
    element: "Air → Akasha",
    boundary: "A power amplifier should make practice cleaner, not more dramatic.",
    links: ["Mantra", "Trataka", "Nada", "Bhakti", "Jnana"],
  },
  {
    title: "Advanced Intensifiers",
    tier: "Advanced Intensifier",
    summary: "High-potency technologies that can accelerate depth only when readiness and guidance are real.",
    dailyCurrent: "Only the visible theory and the protected context belong in casual study; actual application remains teacher-guided.",
    lifetimeMaturation: "Shambhavi, khechari, maha mudra, maha bandha, and kriya-style methods deepen leverage when the practitioner is stable enough to hold them.",
    kosha: "Pranamaya → Vijnanamaya",
    element: "Vayu → Akasha",
    boundary: "Advanced does not mean better for every day; it means more potent when the container is mature.",
    links: ["Shambhavi", "Khechari", "Maha Mudra", "Maha Bandha", "Kriya"],
  },
];
