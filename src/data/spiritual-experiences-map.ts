export type ExperienceTone = "Supportive" | "Neutral" | "Watch Carefully" | "Stop and Ground";
export type ExperienceLayer = "Body" | "Breath-Prana" | "Mind" | "Devotional" | "Meditative" | "Integration";

export type ExperienceEntry = {
  id: string;
  title: string;
  sanskrit?: string;
  layer: ExperienceLayer;
  tone: ExperienceTone;
  essence: string;
  mayMean: string[];
  doNotAssume: string[];
  safeResponse: string;
  deepenBy: string;
  warning: string;
  riverLinks: string[];
};

export type ExperiencePrinciple = {
  title: string;
  body: string;
};

export type GroundingProtocol = {
  title: string;
  when: string;
  steps: string[];
};

export const EXPERIENCE_PRINCIPLES: ExperiencePrinciple[] = [
  {
    title: "Experience is data, not identity",
    body: "An inner event may be useful information, but the seeker should not turn it into a biography: ‘I am awakened,’ ‘I have powers,’ or ‘I am beyond discipline.’",
  },
  {
    title: "The test is life after practice",
    body: "A state is spiritually useful when it leaves the practitioner kinder, clearer, humbler, steadier, more responsible, and less reactive in ordinary duties.",
  },
  {
    title: "Do not amplify destabilization",
    body: "If practice produces panic, insomnia, dissociation, mania-like excitement, head pressure, or inability to function, reduce intensity and seek qualified support instead of adding more technique.",
  },
  {
    title: "Samadhi is not performance",
    body: "Deep absorption is not a story to display. The mature sign is non-clinging, quiet discrimination, and integration into karma yoga, bhakti, and daily conduct.",
  },
];

export const EXPERIENCE_ENTRIES: ExperienceEntry[] = [
  {
    id: "calmness",
    title: "Calmness and Peace",
    sanskrit: "Shanti / Prasada",
    layer: "Mind",
    tone: "Supportive",
    essence: "A sattvic settling of body, breath, and mind. It is valuable because it makes inquiry and meditation easier.",
    mayMean: ["nervous system settling", "practice rhythm becoming smoother", "less rajas in the moment", "a useful entry into steadier attention"],
    doNotAssume: ["I am enlightened", "all vasanas are purified", "I no longer need ethics or lifestyle discipline"],
    safeResponse: "Receive it with gratitude, keep practice simple, and observe whether peace remains in speech, food, work, and relationships.",
    deepenBy: "Return to yama, niyama, mantra, and steady daily rhythm rather than chasing stronger states.",
    warning: "If calmness becomes avoidance of responsibility, it is becoming tamas or bypassing rather than clarity.",
    riverLinks: ["Stage 4", "Stage 13", "Stage 15"],
  },
  {
    id: "heat-cold-tremor",
    title: "Heat, Cold, Tremor, or Vibration",
    sanskrit: "Pranic Sensation",
    layer: "Breath-Prana",
    tone: "Watch Carefully",
    essence: "Body-prana sensations may arise during asana, pranayama, mantra, emotional purification, or stillness.",
    mayMean: ["increased interoception", "release of muscular tension", "pranic movement language", "nervous system activation or discharge"],
    doNotAssume: ["kundalini has awakened", "a chakra has opened", "I should intensify breathwork", "this proves attainment"],
    safeResponse: "Reduce intensity, lengthen exhalation gently, ground through food/walking/rest, and do not force bandha or kumbhaka.",
    deepenBy: "Stabilize through shavasana, gentle nadi shodhana, and daily routine before any subtler practice.",
    warning: "Stop intensifying if sensations become painful, frightening, uncontrollable, or disrupt sleep/functioning.",
    riverLinks: ["Stage 7", "Stage 8", "Stage 9"],
  },
  {
    id: "inner-light",
    title: "Inner Light, Color, or Visual Forms",
    sanskrit: "Jyoti / Darshana-like imagery",
    layer: "Meditative",
    tone: "Neutral",
    essence: "Visual phenomena can appear in meditation, mantra, devotion, fatigue, imagination, or deep concentration.",
    mayMean: ["attention is interiorizing", "the visual field is becoming subtle", "devotional imagery is active", "mind is producing symbolic material"],
    doNotAssume: ["divine command", "third-eye attainment", "literal instruction to act", "superiority over others"],
    safeResponse: "Notice, bow inwardly, and return to the chosen anchor. Do not chase, interpret dramatically, or tell yourself a grand story.",
    deepenBy: "Strengthen dharana through one simple object: breath, mantra, heart, or witness-awareness.",
    warning: "If visions command action, create fear, inflate identity, or disturb functioning, seek qualified support.",
    riverLinks: ["Stage 12", "Stage 14", "Stage 15"],
  },
  {
    id: "inner-sound",
    title: "Inner Sound or Subtle Vibration",
    sanskrit: "Nada",
    layer: "Meditative",
    tone: "Neutral",
    essence: "Inner sound may arise through mantra, bhramari, pratyahara, or natural auditory phenomena. It can support inwardness when held lightly.",
    mayMean: ["mantra current is becoming subtle", "attention is turning inward", "auditory field is being noticed", "nada language is becoming meaningful"],
    doNotAssume: ["automatic nada-laya attainment", "a command from a deity", "a sign to abandon ordinary life"],
    safeResponse: "Listen softly without strain. If it supports quiet attention, allow it; if it becomes obsession, return to breath and grounding.",
    deepenBy: "Keep mantra humble and devotional; let sound dissolve into silence rather than becoming a new object of fascination.",
    warning: "Persistent distressing sounds, tinnitus-like symptoms, or voices need grounded support rather than esoteric interpretation.",
    riverLinks: ["Stage 12", "Stage 13", "Stage 15"],
  },
  {
    id: "bliss",
    title: "Bliss, Love, or Devotional Sweetness",
    sanskrit: "Ananda / Bhava",
    layer: "Devotional",
    tone: "Supportive",
    essence: "Bliss can be a beautiful sattvic opening of heart, devotion, and subtle mind, but it can also become attachment.",
    mayMean: ["heart softening", "bhakti deepening", "sattva increasing", "practice becoming inwardly nourishing"],
    doNotAssume: ["final liberation", "permanent realization", "permission to ignore discipline", "special spiritual status"],
    safeResponse: "Offer the bliss back through gratitude, humility, mantra, and service. Do not cling to recreating it.",
    deepenBy: "Convert sweetness into seva, truthful speech, forgiveness, and non-attachment.",
    warning: "If bliss makes you avoid grief, duty, or grounded life, it is becoming spiritual attachment.",
    riverLinks: ["Stage 12", "Stage 15", "Stage 18"],
  },
  {
    id: "void",
    title: "Void, Emptiness, or Spacelessness",
    sanskrit: "Shunya-like state",
    layer: "Meditative",
    tone: "Watch Carefully",
    essence: "A sense of vast emptiness can arise when ordinary thought-patterns loosen. It may be peaceful, disorienting, or dissociative depending on readiness.",
    mayMean: ["temporary absence of mental content", "deep interiorization", "reduced identification with thought", "possible dissociation if unstable"],
    doNotAssume: ["nihilism", "final realization", "I am beyond the world", "ordinary responsibilities do not matter"],
    safeResponse: "Ground in the body, eat normally, walk, speak gently, and test whether clarity and compassion increase.",
    deepenBy: "Balance jnana with bhakti and karma yoga so emptiness does not become cold detachment.",
    warning: "If void states create fear, numbness, derealization, or inability to function, stop intensifying meditation and seek support.",
    riverLinks: ["Stage 13", "Stage 15", "Stage 16"],
  },
  {
    id: "witness",
    title: "Witness State",
    sanskrit: "Sakshi Bhava",
    layer: "Meditative",
    tone: "Supportive",
    essence: "Recognition that sensations, thoughts, emotions, and states are known by awareness. This is important but must mature beyond concept.",
    mayMean: ["disidentification from thought", "beginning of Vedantic inquiry", "more stable meditation", "space between impulse and action"],
    doNotAssume: ["ego is gone", "I am beyond emotion", "relationships no longer matter", "I have completed the path"],
    safeResponse: "Let witness-recognition make you more compassionate and responsible, not detached in a cold or superior way.",
    deepenBy: "Use self-inquiry, humility, and karma yoga to integrate witness-awareness into action.",
    warning: "If witness becomes emotional dissociation or avoidance of intimacy, rebalance with devotion, grounding, and guidance.",
    riverLinks: ["Stage 1", "Stage 15", "Stage 17"],
  },
  {
    id: "absorption",
    title: "Absorption and Samadhi-like States",
    sanskrit: "Dhyana / Samadhi Glimpse",
    layer: "Meditative",
    tone: "Watch Carefully",
    essence: "Deep absorption may occur when concentration becomes continuous and the usual subject-object tension softens.",
    mayMean: ["dharana has matured toward dhyana", "mind is becoming one-pointed", "egoic narration is temporarily quiet", "a genuine glimpse or a temporary state"],
    doNotAssume: ["permanent realization", "siddhi", "teacher status", "no more purification is needed"],
    safeResponse: "Remain quiet, integrate slowly, continue ethics and service, and avoid public claims of attainment.",
    deepenBy: "Let absorption ripen through steadiness, vairagya, devotion, and guidance rather than display.",
    warning: "If absorption is followed by grandiosity, insomnia, inability to work, or contempt for others, simplify practice and seek support.",
    riverLinks: ["Stage 14", "Stage 15", "Stage 16"],
  },
  {
    id: "sahaja",
    title: "Living Awareness",
    sanskrit: "Sahaja / Samadhi in Life",
    layer: "Integration",
    tone: "Supportive",
    essence: "The maturing of awareness into ordinary life: humility, service, non-clinging, dharma, compassion, and natural presence.",
    mayMean: ["practice is integrating", "awareness remains during action", "less craving for special states", "karma yoga and bhakti are becoming natural"],
    doNotAssume: ["nothing can destabilize me", "I am beyond feedback", "I should teach without qualification"],
    safeResponse: "Keep life simple, remain teachable, serve quietly, and continue purification without self-image.",
    deepenBy: "Measure the path through conduct: speech, money, desire, family, work, fatigue, criticism, and service.",
    warning: "If 'living awareness' becomes an identity, return to humility, teacher discernment, and ordinary duties.",
    riverLinks: ["Stage 17", "Stage 18"],
  },
];

export const GROUNDING_PROTOCOLS: GroundingProtocol[] = [
  {
    title: "Green Zone — integrate gently",
    when: "Calmness, gentle devotion, mild clarity, or stable witness-awareness that improves daily conduct.",
    steps: ["journal briefly", "offer gratitude", "continue the same simple practice", "test through speech and service"],
  },
  {
    title: "Amber Zone — reduce intensity",
    when: "Strong heat, tremor, bliss-attachment, void disorientation, repeated visions, or sleep disturbance beginning to appear.",
    steps: ["stop adding new methods", "avoid kumbhaka/bandha intensity", "walk and eat normally", "prioritize sleep", "speak to a grounded teacher or mentor"],
  },
  {
    title: "Red Zone — stop and seek support",
    when: "Panic, dissociation, persistent insomnia, voices commanding action, mania-like excitement, inability to function, or pressure/pain in head/body.",
    steps: ["stop advanced practice", "ground through ordinary life", "contact qualified medical or mental-health support when severe", "do not interpret crisis as attainment"],
  },
];
