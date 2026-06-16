export type ReadinessBand = "Foundation" | "Stabilization" | "Inner Practice" | "Teacher-Guided" | "Protected";

export type ReadinessLevel = {
  id: string;
  num: number;
  band: ReadinessBand;
  title: string;
  subtitle: string;
  essence: string;
  signs: string[];
  suitable: string[];
  avoid: string[];
  nextGate: string;
  riverLinks: string[];
};

export type PracticeLane = {
  title: string;
  status: "Open" | "Conditional" | "Teacher-Guided" | "Do-Not-DIY";
  summary: string;
  examples: string[];
  gate: string;
};

export type DiagnosticPrompt = {
  title: string;
  question: string;
  interpretation: string;
};

export const ADHIKARA_PRINCIPLES = [
  {
    title: "Readiness is compassion, not restriction",
    body: "Adhikara prevents the seeker from confusing curiosity with capacity. A practice withheld today may become safe later when lifestyle, body, breath, mind, and guidance mature.",
  },
  {
    title: "The vessel is assessed before the current",
    body: "Before adding intensity, evaluate sleep, food, digestion, emotional steadiness, daily ethics, breath comfort, and capacity to function in ordinary responsibilities.",
  },
  {
    title: "Progress means stability after practice",
    body: "A method is suitable when it leaves the practitioner clearer, kinder, steadier, more grounded, and more capable of service — not merely excited during practice.",
  },
  {
    title: "Advanced knowledge can be visible without being executable",
    body: "Sadhana OS can explain siddhi, kundalini, khechari, mahavedha, and formal kriya as doctrine while keeping activation methods protected from public DIY use.",
  },
];

export const READINESS_LEVELS: ReadinessLevel[] = [
  {
    id: "new-seeker",
    num: 1,
    band: "Foundation",
    title: "New Seeker",
    subtitle: "Orientation before technique",
    essence: "The seeker is sincere but still needs right view, vocabulary, and basic rhythm before deeper practice.",
    signs: ["Curious but confused by many paths", "No stable daily routine yet", "May chase powerful methods before understanding the aim"],
    suitable: ["Right View", "Human Architecture", "Yama and Niyama reflection", "gentle daily remembrance", "basic glossary study"],
    avoid: ["advanced pranayama", "kumbhaka", "kundalini activation", "siddhi fascination", "teacher-shopping from excitement"],
    nextGate: "Can maintain a simple daily rhythm and understands that moksha/living awareness is the aim, not power or experience.",
    riverLinks: ["Stage 1", "Stage 2", "Daily Sadhana"],
  },
  {
    id: "lifestyle-stabilizer",
    num: 2,
    band: "Foundation",
    title: "Lifestyle Stabilizer",
    subtitle: "Food, sleep, speech, and conduct become the first practice",
    essence: "The body-mind is still being prepared. The most powerful practice is stabilizing ahara, nidra, brahmacharya, and ethical conduct.",
    signs: ["Sleep or food is irregular", "Mood and energy fluctuate strongly", "Practice is inconsistent or used only during crisis"],
    suitable: ["Lifestyle Foundation", "simple cleansing", "walking", "sukshma vyayama", "short mantra/prayer", "karma yoga in ordinary duties"],
    avoid: ["long seated practice", "strong breathwork", "intense fasting", "heavy shatkarma", "identity as an advanced practitioner"],
    nextGate: "Can keep sleep, food, and basic conduct stable enough that practice does not become compensation for chaos.",
    riverLinks: ["Stage 3", "Stage 4", "Stage 5"],
  },
  {
    id: "body-ready",
    num: 3,
    band: "Stabilization",
    title: "Body-Ready Practitioner",
    subtitle: "The body becomes a steady temple",
    essence: "The seeker can begin structured asana and relaxation while keeping the practice non-aggressive and meditative.",
    signs: ["Can practice gently without pain-chasing", "Can rest in shavasana", "Understands that asana prepares meditation rather than proving flexibility"],
    suitable: ["sukshma vyayama", "balanced asana", "shavasana", "body awareness", "gentle daily sequence"],
    avoid: ["pain-based discipline", "advanced inversions without training", "deep backbends without suitability", "skipping relaxation before breathwork"],
    nextGate: "Breath remains calm during and after movement, and the nervous system settles rather than becomes more agitated.",
    riverLinks: ["Stage 6", "Stage 7", "Daily Sadhana"],
  },
  {
    id: "breath-ready",
    num: 4,
    band: "Stabilization",
    title: "Breath-Ready Practitioner",
    subtitle: "Smoothness before pranayama power",
    essence: "The seeker can work with foundational pranayama when the breath is comfortable, non-panicked, and not forced.",
    signs: ["Can observe breath without anxiety", "Can maintain gentle nadi shodhana", "Feels clearer and calmer after practice, not pressured or breathless"],
    suitable: ["natural breath awareness", "dirgha breath", "longer exhale", "nadi shodhana", "bhramari", "soft ujjayi if suitable"],
    avoid: ["forced kumbhaka", "aggressive kapalabhati", "bhastrika", "ratio obsession", "using breathwork to chase visions or heat"],
    nextGate: "Pranayama creates softness, clarity, and steadiness for several weeks without insomnia, panic, dizziness, or pressure symptoms.",
    riverLinks: ["Stage 8", "Prana Vidya", "Practice Safety"],
  },
  {
    id: "mind-ready",
    num: 5,
    band: "Inner Practice",
    title: "Mind-Ready Practitioner",
    subtitle: "The senses can return inward without suppression",
    essence: "The seeker can practice pratyahara, dharana, mantra, and meditation with steadiness and without chasing experiences.",
    signs: ["Can sit quietly without forcing", "Can return attention after distraction", "Can distinguish calm experience from realization"],
    suitable: ["pratyahara", "dharana", "simple mantra", "witness practice", "daily contemplation", "short-to-medium dhyana"],
    avoid: ["forcing ajna focus", "obsession with inner lights/sounds", "suppressing emotion", "declaring awakening after temporary states"],
    nextGate: "Meditation increases humility, ethical sensitivity, and capacity for daily life rather than escape or grandiosity.",
    riverLinks: ["Stage 12", "Stage 13", "Stage 14", "Stage 15"],
  },
  {
    id: "teacher-guided",
    num: 6,
    band: "Teacher-Guided",
    title: "Teacher-Guided Practitioner",
    subtitle: "The method now requires transmission, correction, and containment",
    essence: "Some practices cannot be made safe by reading. They require a qualified teacher, lineage context, and correction of subtle mistakes.",
    signs: ["Stable foundation already exists", "Practitioner can accept correction", "There is access to a competent teacher and grounded sangha"],
    suitable: ["bandha refinement", "selected mudra", "mantra diksha", "formal kriya only in lineage", "advanced contemplation with guidance"],
    avoid: ["self-initiating advanced kriya", "secret techniques from videos", "teacher dependency", "unverified guru charisma", "sexual/money/power manipulation"],
    nextGate: "Guidance is ethical, transparent, grounded, and does not isolate the seeker from discrimination, duty, family, or support.",
    riverLinks: ["Stage 9", "Stage 10", "Stage 11", "Guru Discernment"],
  },
  {
    id: "protected-doctrine",
    num: 7,
    band: "Protected",
    title: "Protected Doctrine Zone",
    subtitle: "Visible for understanding, closed for DIY execution",
    essence: "The seeker may study advanced/exotic territory to understand the map, but the site does not convert it into public step-by-step practice.",
    signs: ["Topic involves strong energy manipulation", "Practice can destabilize body, breath, mind, sexuality, or ego", "Tradition itself treats the method as initiated or secret"],
    suitable: ["doctrine study", "safety warnings", "historical/source map", "humility and non-attachment", "questions for qualified guidance"],
    avoid: ["activation methods", "forced kundalini language", "siddhi pursuit", "khechari cutting/stretching instructions", "vajroli/sahajoli/amaroli technique", "mahabandha/mahavedha recipes"],
    nextGate: "No public content turns protected doctrine into a mechanical procedure. Curiosity is redirected into ethics, devotion, service, and readiness.",
    riverLinks: ["Stage 11", "Stage 16", "Siddhi Map", "Do-Not-Do Safety"],
  },
];

export const PRACTICE_LANES: PracticeLane[] = [
  {
    title: "Open Lane",
    status: "Open",
    summary: "Gentle practices that most seekers can study and apply with common sense, assuming normal health and no distress response.",
    examples: ["right view study", "yama-niyama reflection", "simple prayer", "gentle sukshma movement", "journaling"],
    gate: "Practice leaves the seeker grounded, kind, and functional.",
  },
  {
    title: "Conditional Lane",
    status: "Conditional",
    summary: "Methods that may be safe when the person is stable, but should be reduced or avoided during illness, panic, insomnia, dissociation, or major life instability.",
    examples: ["structured asana", "nadi shodhana", "bhramari", "longer meditation", "fasting discipline"],
    gate: "No dizziness, breath distress, pressure symptoms, emotional flooding, or loss of ordinary function.",
  },
  {
    title: "Guided Lane",
    status: "Teacher-Guided",
    summary: "Practices where subtle mistakes matter and correction is required to prevent egoic, energetic, or physical imbalance.",
    examples: ["real bandha training", "intermediate mudra", "mantra diksha", "formal kriya", "deeper chakra/nadi practices"],
    gate: "Qualified teacher, ethical lineage context, and readiness already established.",
  },
  {
    title: "Protected Lane",
    status: "Do-Not-DIY",
    summary: "Doctrine may be studied, but public step-by-step activation is not offered because misuse can harm the seeker or invite manipulation.",
    examples: ["khechari", "vajroli", "shakti chalana", "kundalini activation", "siddhi-oriented samyama", "mahavedha"],
    gate: "Knowledge remains framed as caution, map-literacy, and humility — not practice instruction.",
  },
];

export const DIAGNOSTIC_PROMPTS: DiagnosticPrompt[] = [
  {
    title: "After-practice test",
    question: "For the next 12–24 hours, am I steadier, kinder, clearer, and more functional — or more inflated, restless, pressured, or dissociated?",
    interpretation: "The after-effect is more trustworthy than the peak experience during practice.",
  },
  {
    title: "Motivation test",
    question: "Am I practicing for purification and living awareness, or for power, visions, identity, control, and specialness?",
    interpretation: "Unclean motivation does not become safe merely because the method is traditional.",
  },
  {
    title: "Vessel test",
    question: "Are my sleep, food, digestion, speech, responsibilities, and emotional baseline stable enough to hold more intensity?",
    interpretation: "If the vessel is unstable, intensity should decrease and foundations should strengthen.",
  },
  {
    title: "Guidance test",
    question: "Does this practice require correction, lineage context, or personal observation by someone qualified?",
    interpretation: "If yes, Sadhana OS may explain the doctrine but should not provide execution steps.",
  },
];

export const RED_FLAG_SIGNALS = [
  "breath distress, dizziness, chest pressure, or pressure in the head",
  "panic, insomnia, dissociation, mania-like excitement, or inability to function",
  "spiritual grandiosity: ‘I am chosen, advanced, beyond ethics, or above ordinary duties’",
  "obsession with kundalini, siddhis, third-eye activation, or secret techniques",
  "teacher or group pressure involving secrecy, money, sexuality, fear, or isolation",
  "practice being used to avoid medical care, mental-health support, livelihood, family, or responsibility",
];
