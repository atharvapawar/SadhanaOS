export type ContentTier = "Core Spine" | "Power Amplifier" | "Advanced Intensifier" | "Support System";

export type StageOverlay = {
  tier: ContentTier;
  kosha: string;
  element: string;
  note: string;
};

export const TIER_STYLES: Record<ContentTier, string> = {
  "Core Spine": "border-primary/35 bg-primary/10 text-primary",
  "Power Amplifier": "border-sky-400/25 bg-sky-400/10 text-sky-200",
  "Advanced Intensifier": "border-amber-400/25 bg-amber-400/10 text-amber-100",
  "Support System": "border-white/10 bg-white/[0.04] text-muted-foreground",
};

export const STAGE_METADATA: Record<number, StageOverlay> = {
  1: {
    tier: "Core Spine",
    kosha: "Vijnanamaya — discernment awakens",
    element: "Akasha — the witness begins to see the whole field",
    note: "Right View is the first load-bearing move: it stops confusion before technique intensifies.",
  },
  2: {
    tier: "Core Spine",
    kosha: "All Koshas — the full instrument is mapped",
    element: "Pancha Mahabhuta — the elemental map is introduced",
    note: "Human Architecture gives the practitioner the map needed to avoid spiritual misplacement.",
  },
  3: {
    tier: "Core Spine",
    kosha: "Manomaya — ethical climate begins to soften mind-patterns",
    element: "Jala — fluidity and relational cleansing",
    note: "Yama begins practical purification through conduct, not theory.",
  },
  4: {
    tier: "Core Spine",
    kosha: "Manomaya → Vijnanamaya — inner alignment grows",
    element: "Jala → Agni — clean inner fire is cultivated",
    note: "Niyama gives the path a sacred container so practice does not leak power.",
  },
  5: {
    tier: "Core Spine",
    kosha: "Annamaya — life rhythm becomes a true support",
    element: "Prithvi + Jala — nourishment and steadiness",
    note: "Lifestyle alignment turns ordinary life into part of the practice path.",
  },
  6: {
    tier: "Core Spine",
    kosha: "Annamaya — the body-vessel is cleared",
    element: "Prithvi + Jala + Agni — gross obstruction is cleared",
    note: "Shatkarma removes blockage so subtler practices are not built on congestion.",
  },
  7: {
    tier: "Core Spine",
    kosha: "Annamaya — steadiness in the body",
    element: "Prithvi + Jala — the body can sit without disturbance",
    note: "Asana makes the body transparent enough to stop interfering with meditation.",
  },
  8: {
    tier: "Core Spine",
    kosha: "Pranamaya — prana begins to harmonize",
    element: "Vayu + Agni — breath becomes refined and directed",
    note: "Pranayama is a real pivot from gross life rhythm into energetic regulation.",
  },
  9: {
    tier: "Advanced Intensifier",
    kosha: "Pranamaya — current is contained and directed",
    element: "Vayu + Akasha — energy can be sealed and lifted",
    note: "Bandha increases leverage on prana and should stay protected by readiness.",
  },
  10: {
    tier: "Advanced Intensifier",
    kosha: "Pranamaya → Manomaya — energy and mind begin to fuse",
    element: "Akasha — the seal becomes subtle",
    note: "Mudra redirects attention and energy together into a tighter inner circuit.",
  },
  11: {
    tier: "Advanced Intensifier",
    kosha: "Pranamaya → Manomaya — inner technologies mature",
    element: "Akasha — inner space and subtle currents are touched",
    note: "Antar Kriya is high-potency territory and must remain teacher-guided.",
  },
  12: {
    tier: "Power Amplifier",
    kosha: "Manomaya — sound reorganizes the mind-field",
    element: "Akasha — sound-current opens inner space",
    note: "Mantra is a direct amplifier of attention, devotion, and inwardization.",
  },
  13: {
    tier: "Core Spine",
    kosha: "Manomaya — senses stop feeding outwardly",
    element: "Akasha — inner silence becomes available",
    note: "Pratyahara is the turning point where the senses stop dictating the path.",
  },
  14: {
    tier: "Core Spine",
    kosha: "Vijnanamaya — one-pointed discernment stabilizes",
    element: "Akasha refined — attention can remain on one object",
    note: "Dharana is the beginning of stable inner holding.",
  },
  15: {
    tier: "Core Spine",
    kosha: "Vijnanamaya — the flow of awareness becomes continuous",
    element: "Akasha — continuity replaces intermittent effort",
    note: "Dhyana is the maturation of sustained inner flow.",
  },
  16: {
    tier: "Core Spine",
    kosha: "Vijnanamaya → Anandamaya — absorption deepens beyond the separate knower",
    element: "Beyond element fixation — the map is transcended from within",
    note: "Samadhi is profound, but the map remains careful about not confusing absorption with finality.",
  },
  17: {
    tier: "Support System",
    kosha: "Beyond kosha identity — realization must survive ordinary life",
    element: "Beyond element-clinging — the body-life is no longer the reference point",
    note: "Integration tests whether realization has become wisdom rather than experience-collecting.",
  },
  18: {
    tier: "Support System",
    kosha: "Beyond all kosha maps — the instrument is transparent",
    element: "Beyond all element maps — no identity remains in element language",
    note: "Sahaja Karma Yoga is the lived expression of realization in ordinary action.",
  },
};

export function getStageMetadata(stageNum: number): StageOverlay {
  return STAGE_METADATA[stageNum] ?? {
    tier: "Support System",
    kosha: "Unmapped",
    element: "Unmapped",
    note: "",
  };
}
