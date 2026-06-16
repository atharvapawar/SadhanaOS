export type SignalLevel = "load-bearing" | "amplifier" | "intensifier" | "meta-process" | "integration";

export const HUMAN_KERNEL_THESIS = {
  title: "Sadhana OS Core Model",
  subtitle: "A unified map of body, prana, mind, identity, awareness, and Self.",
  body:
    "The same path is described differently by Panchakosha, Sharira Traya, Antahkarana, Guna theory, Tantra, Raja Yoga, Kriya, Nath, and Vedanta. The architecture becomes strong when these maps are integrated rather than treated as competing truths.",
} as const;

export const HUMAN_LAYERS = [
  {
    num: "01",
    name: "Physical System",
    correspondence: "Annamaya Kosha · Sthula Sharira · Earth dominant",
    illusion: "I am the body.",
    coreFunction: "Stability, nourishment, hygiene, posture, recovery, and contact with ordinary life.",
    loadBearing: ["Yama", "Niyama", "Lifestyle", "Shatkarma", "Asana", "Tapas"],
    maturation: "Body becomes supportive, not noisy; sitting is possible without constant discomfort.",
    failureMode: "Ignoring the body and trying to 'go straight to meditation'.",
    element: "Earth",
  },
  {
    num: "02",
    name: "Pranic System",
    correspondence: "Pranamaya Kosha · Sukshma Sharira · Vayu network",
    illusion: "I am my energy state.",
    coreFunction: "Breath, vitality, circulation of force, balancing excess and depletion.",
    loadBearing: ["Pranayama", "Bandha", "Mudra", "Kriya", "Kundalini process awareness"],
    maturation: "Prana becomes smooth, steady, and responsive without agitation or dullness.",
    failureMode: "Forcing heat, retention, or power without prerequisite stability.",
    element: "Water / Fire",
  },
  {
    num: "03",
    name: "Mental System",
    correspondence: "Manomaya Kosha · Antahkarana (Manas/Chitta) · Air dominant",
    illusion: "I am my thoughts and moods.",
    coreFunction: "Sensing, memory, emotion, reaction, imagination, and ordinary attention.",
    loadBearing: ["Pratyahara", "Mantra", "Trataka", "Nada", "Dharana"],
    maturation: "Mind becomes usable as an instrument instead of a master.",
    failureMode: "Mistaking calm thought-stream for realization.",
    element: "Air",
  },
  {
    num: "04",
    name: "Identity System",
    correspondence: "Vijnanamaya Kosha · Buddhi / Ahamkara refinement · Witness zone",
    illusion: "I am the doer, the knower, the seeker, the spiritual person.",
    coreFunction: "Discernment, right seeing, decision, self-modeling, ego transparency.",
    loadBearing: ["Self Inquiry", "Jnana", "Neti Neti", "Witness Practice", "Surrender"],
    maturation: "Identity becomes porous; witnessing begins to precede reaction.",
    failureMode: "Subtle spiritual ego and attainment identity.",
    element: "Space",
  },
  {
    num: "05",
    name: "Awareness Field",
    correspondence: "Anandamaya interface · deep stillness · causal ease",
    illusion: "I am the witness, I am the bliss, I am the state.",
    coreFunction: "Nonconceptual presence, absorption, silence, peace, unbound awareness.",
    loadBearing: ["Dhyana", "Samadhi", "Grace", "Devotional surrender"],
    maturation: "Awareness remains even when states change.",
    failureMode: "Clinging to bliss or trance as finality.",
    element: "Beyond elements",
  },
  {
    num: "06",
    name: "Absolute Self",
    correspondence: "Atman / Brahman / Shiva · beyond koshas and gunas",
    illusion: "The Self is an object to attain.",
    coreFunction: "The ever-present reality in which all layers appear and disappear.",
    loadBearing: ["Recognition", "Abidance", "Sahaja", "Living liberation", "Integration"],
    maturation: "Freedom is not dependent on special states.",
    failureMode: "Trying to convert the Absolute into a personal achievement.",
    element: "Beyond description",
  },
] as const;

export const GUNA_ENGINE = [
  {
    name: "Tamas",
    signs: ["dullness", "inertia", "sleepiness", "avoidance", "heaviness"],
    unlocks: ["Tapas", "clean routine", "light fasting if suitable", "surya-style practice", "vigorous but sane asana"],
    distortion: "Confusing collapse for surrender.",
  },
  {
    name: "Rajas",
    signs: ["agitation", "ambition", "restlessness", "comparison", "spiritual performance"],
    unlocks: ["Nadi shodhana", "mantra", "bhakti", "simplification", "steady rhythm"],
    distortion: "Confusing intensity for depth.",
  },
  {
    name: "Sattva",
    signs: ["clarity", "lightness", "order", "discernment", "purity"],
    unlocks: ["self inquiry", "meditation", "sacred study", "service", "quiet abidance"],
    distortion: "Confusing clarity for liberation.",
  },
  {
    name: "Transcendence",
    signs: ["equanimity", "non-clinging", "spontaneity", "humility"],
    unlocks: ["sahaja living", "unforced service", "nondual stability"],
    distortion: "Claiming a permanent attainment identity.",
  },
] as const;

export const KOSHA_DIAGNOSTICS = [
  {
    name: "Annamaya",
    maturity: "stable body, sleep, digestion, and posture",
    blockage: "body obsession or body neglect",
    prescriptions: ["ahara", "nidra", "asana", "shatkarma"],
  },
  {
    name: "Pranamaya",
    maturity: "steady breath, clear vitality, balanced current",
    blockage: "forcing prana or feeling energy as identity",
    prescriptions: ["pranayama", "bandha", "mudra", "gentle kriya"],
  },
  {
    name: "Manomaya",
    maturity: "attention can return, emotions can be witnessed",
    blockage: "compulsive narration and sensory addiction",
    prescriptions: ["pratyahara", "mantra", "trataka", "dharana"],
  },
  {
    name: "Vijnanamaya",
    maturity: "discernment, surrender, and transparent ego",
    blockage: "subtle superiority and attainment consciousness",
    prescriptions: ["self inquiry", "jnana", "witnessing", "satsang"],
  },
  {
    name: "Anandamaya",
    maturity: "quiet bliss without clinging",
    blockage: "attachment to absorptive sweetness",
    prescriptions: ["dhyana", "samadhi", "devotion", "non-clinging"],
  },
] as const;

export const GRANTHI_MAP = [
  {
    name: "Brahma Granthi",
    theme: "body attachment, fear, survival, sleepiness",
    untyingKeys: ["ethics", "routine", "clean diet", "asana", "basic pranayama"],
  },
  {
    name: "Vishnu Granthi",
    theme: "desire, emotional possession, attachment to subtle pleasure",
    untyingKeys: ["devotion", "selfless action", "steady pranayama", "pratyahara"],
  },
  {
    name: "Rudra Granthi",
    theme: "egoic certainty, spiritual identity, subtle doership",
    untyingKeys: ["self inquiry", "dhyana", "surrender", "witness abidance"],
  },
] as const;

export const EGO_MAP = [
  {
    type: "Gross ego",
    pattern: "status, control, ownership, defense",
    antidote: "ethical living and humility in action",
  },
  {
    type: "Spiritual ego",
    pattern: "purity, knowledge, specialness, performance",
    antidote: "karma yoga, service, and ordinary accountability",
  },
  {
    type: "Witness ego",
    pattern: "I am the observer, therefore above the world",
    antidote: "heartfulness, compassion, and relational honesty",
  },
  {
    type: "Causal ego",
    pattern: "I am free, I have arrived, nothing touches me",
    antidote: "deep inquiry, surrender, and continued integration",
  },
] as const;

export const PRACTICE_MATRIX = [
  { name: "Yama", class: "load-bearing", layer: "Foundation", role: "removes violence, deceit, greed, and fragmentation" },
  { name: "Niyama", class: "load-bearing", layer: "Foundation", role: "builds purity, discipline, contentment, and surrender" },
  { name: "Lifestyle", class: "load-bearing", layer: "Foundation", role: "stabilizes food, sleep, conduct, and daily rhythm" },
  { name: "Shatkarma", class: "load-bearing", layer: "Purification", role: "clears gross and subtle congestion" },
  { name: "Asana", class: "load-bearing", layer: "Somatic", role: "creates a steady seat and body integration" },
  { name: "Pranayama", class: "load-bearing", layer: "Pranic", role: "refines life-force and bridges body to mind" },
  { name: "Bandha", class: "load-bearing", layer: "Pranic", role: "organizes prana and prevents leakage" },
  { name: "Mudra", class: "load-bearing", layer: "Pranic", role: "seals and redirects subtle force" },
  { name: "Pratyahara", class: "load-bearing", layer: "Attention", role: "withdraws the senses inward" },
  { name: "Dharana", class: "load-bearing", layer: "Attention", role: "stabilizes one-pointedness" },
  { name: "Dhyana", class: "load-bearing", layer: "Absorption", role: "sustains uninterrupted contemplative flow" },
  { name: "Samadhi", class: "load-bearing", layer: "Absorption", role: "reveals objectless stillness and unity" },
  { name: "Mantra", class: "amplifier", layer: "Attention", role: "stabilizes prana and attention through sacred sound" },
  { name: "Trataka", class: "amplifier", layer: "Attention", role: "compresses distraction into one support" },
  { name: "Nada", class: "amplifier", layer: "Absorption", role: "lures attention toward inner subtlety" },
  { name: "Bhakti", class: "amplifier", layer: "Heart", role: "softens ego and makes surrender natural" },
  { name: "Jnana / Self Inquiry", class: "amplifier", layer: "Identity", role: "cuts false identification at the root" },
  { name: "Witness Consciousness", class: "integration", layer: "All", role: "persists through body, prana, and mind changes" },
  { name: "Sacred Integration", class: "integration", layer: "Life", role: "prevents attainment from remaining isolated" },
  { name: "Kundalini Process", class: "meta-process", layer: "Whole system", role: "describes awakening dynamics, not a DIY stunt" },
  { name: "Shambhavi / Khechari / Maha Mudra / Maha Bandha", class: "intensifier", layer: "Advanced", role: "teacher-guided technologies for mature systems" },
  { name: "Karma Yoga", class: "integration", layer: "Life", role: "removes ownership from action and stabilizes realization" },
  { name: "Guru / Sangha / Shastra", class: "integration", layer: "Context", role: "transmits correction, support, and continuity" },
  { name: "Sahaja Living", class: "integration", layer: "Life", role: "natural, effortless abidance in daily action" },
  { name: "Long-Term Evolution Engine", class: "meta-process", layer: "Time", role: "tracks plateaus, regressions, aging, and seasonal adaptation over years" },
] as const;

export const STAGE_ASCENT = [
  { title: "Body Identification", unlocks: ["ethical foundation", "lifestyle", "cleansing", "steady posture"], danger: "trying to meditate over chaos" },
  { title: "Pranic Awareness", unlocks: ["breath observation", "pranayama", "bandha", "mudra"], danger: "forcing force" },
  { title: "Mental Mastery", unlocks: ["pratyahara", "mantra", "trataka", "dharana"], danger: "using concentration as repression" },
  { title: "Witness Consciousness", unlocks: ["self inquiry", "jnana", "witness practice"], danger: "spiritual superiority" },
  { title: "Meditative Absorption", unlocks: ["dhyana", "samadhi", "nada"], danger: "clinging to bliss or trance" },
  { title: "Liberation", unlocks: ["nondual recognition", "neti neti", "abidance"], danger: "turning freedom into an attainment" },
  { title: "Integration", unlocks: ["karma yoga", "service", "relationship practice"], danger: "failing to embody realization" },
  { title: "Sahaja Living", unlocks: ["effortless awareness", "ordinary sacred action"], danger: "confusing ease with passivity" },
] as const;

export const MISALIGNMENTS = [
  {
    title: "Overemphasized in modern systems",
    items: ["asana aesthetics", "flexibility as identity", "information without transformation", "peak experiences without integration"],
  },
  {
    title: "Underemphasized in modern systems",
    items: ["pratyahara", "lifestyle discipline", "witness training", "karma yoga", "guru discernment", "integration"],
  },
  {
    title: "Misplaced in weak systems",
    items: ["advanced mudra before pranic stability", "kundalini claims before purification", "self-inquiry without body/prana support", "bhakti reduced to sentiment"],
  },
  {
    title: "Must be retained",
    items: ["yama and niyama", "pranayama", "mantra", "jnana", "bhakti", "guru", "sangha", "sahaja living"],
  },
] as const;
