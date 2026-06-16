export interface ConstitutionProfile {
  name: string;
  bias: string;
  supports: string[];
  intensifies: string[];
  soften: string[];
  practiceBias: string;
  caution: string;
}

export interface RhythmBlock {
  period: string;
  aim: string;
  supports: string[];
  caution: string;
}

export const CONSTITUTION_PROFILES: ConstitutionProfile[] = [
  {
    name: "Vata",
    bias: "Air / Space — mobile, subtle, variable, quick to amplify both clarity and agitation.",
    supports: [
      "Regular sleep, regular meals, warmth, oil, and predictable routine",
      "Shorter sitting with steadiness rather than long strain",
      "Grounding mantra, gentle asana, and calm breath observation",
      "Nourishing food, earlier evenings, and fewer competing practices",
    ],
    intensifies: [
      "Mantra repetition that settles the mind",
      "Gentle nadi shodhana with no force or retention",
      "Stable daily ritual rather than experimental variety",
    ],
    soften: [
      "Long fasts",
      "Aggressive breathwork",
      "Sleep irregularity",
      "Too many practices at once",
      "Overstimulation and spiritual restlessness",
    ],
    practiceBias: "Ground first, then refine. Keep practice warm, simple, and repeatable.",
    caution: "When Vata rises, the path becomes airy. Reduce intensity before adding more technique.",
  },
  {
    name: "Pitta",
    bias: "Fire / Water — sharp, penetrating, disciplined, but prone to heat, intensity, and self-judgment.",
    supports: [
      "Cooling rhythm, humility, devotion, and enough rest",
      "Less comparison, less performance, more sincerity",
      "Heart-opening prayer, mantra, and steady witnessing",
      "Practice in a way that preserves softness and patience",
    ],
    intensifies: [
      "Cooling and balancing breath awareness",
      "Gentle concentration without strain",
      "Service, surrender, and the study of non-ownership",
    ],
    soften: [
      "Heat-chasing practices",
      "Overly forceful pranayama",
      "Pushing through irritation",
      "Competitive discipline",
      "Spiritual pride",
    ],
    practiceBias: "Cool the fire so it becomes light, bright, and usable rather than burning the instrument.",
    caution: "When Pitta dominates, less aggression and more surrender usually create faster real progress.",
  },
  {
    name: "Kapha",
    bias: "Earth / Water — stable, nourishing, and resilient, but prone to heaviness, inertia, and oversleep.",
    supports: [
      "Early rising, lightness, purposeful movement, and variety",
      "Brisk asana, invigorating breath, and active engagement",
      "Clear goals, clean environment, and steady momentum",
      "Mantra or japa that lifts attention out of dullness",
    ],
    intensifies: [
      "More dynamic asana and walking",
      "Uplifting breath awareness when stable and appropriate",
      "Practice that invites energy, alertness, and clarity",
    ],
    soften: [
      "Oversleeping",
      "Heavy food without awareness",
      "Passive practice",
      "Long dull sitting done to avoid action",
      "Comfort that becomes stagnation",
    ],
    practiceBias: "Activate without violence. The aim is lightness, not restlessness.",
    caution: "When Kapha rises, the answer is usually not more abstraction — it is more honest activation and clean rhythm.",
  },
  {
    name: "Mixed / Seasonal",
    bias: "Most practitioners shift across seasons, life stress, age, and discipline. The current state matters more than labels.",
    supports: [
      "Use the diagnostic engine and watch the current season of the body-mind",
      "Adjust food, sleep, intensity, and breath according to real signs",
      "Let practice serve the vessel instead of forcing an identity",
    ],
    intensifies: [
      "Constitution-aware selection of the next correct practice",
      "Readiness-based dosage rather than fixed ambition",
    ],
    soften: [
      "Rigid self-labeling",
      "Importing someone else’s routine without adaptation",
      "Treating a constitution label as destiny",
    ],
    practiceBias: "Constitution is a tuning lens, not a prison. The living state matters.",
    caution: "When the state changes, the practice dose should change too.",
  },
];

export const RHYTHM_BLOCKS: RhythmBlock[] = [
  {
    period: "Morning — Begin clean",
    aim: "Start before the senses are fully captured by the world.",
    supports: [
      "Right View remembrance",
      "Gentle body opening or steady seat preparation",
      "Natural breath observation",
      "Short mantra, prayer, or silent witnessing",
    ],
    caution: "Keep it repeatable. The correct morning practice should not create strain that lasts into the day.",
  },
  {
    period: "Midday — Act as sadhana",
    aim: "Turn work, speech, and duty into karma yoga instead of letting the day fragment the river.",
    supports: [
      "Clear intention before action",
      "Posture, breath, and speech awareness during action",
      "Release ownership of results after action",
    ],
    caution: "Non-attachment is not drift, carelessness, or emotional withdrawal.",
  },
  {
    period: "Evening — Digest and integrate",
    aim: "Let impressions settle so samskara does not harden invisibly.",
    supports: [
      "Review one reactivity and one clarity",
      "Reduce stimulation before sleep",
      "Soft body, soft breath, soft speech",
      "Gratitude, prayer, or quiet reflection",
    ],
    caution: "Do not end the day with self-criticism, spiritual pressure, or more stimulation.",
  },
];

export const PRACTICE_TUNING = [
  {
    title: "If sleep becomes unstable",
    rule: "Reduce intensity first. Return to ground, rhythm, and earlier rest.",
  },
  {
    title: "If heat or pressure rises",
    rule: "Cool the practice. Reduce strain, ambition, and forceful breath.",
  },
  {
    title: "If heaviness or dullness rises",
    rule: "Lighten the practice. Add movement, earlier rising, and clearer purpose.",
  },
  {
    title: "If the mind becomes scattered",
    rule: "Simplify. Fewer methods, one mantra, one current, one honest routine.",
  },
];
