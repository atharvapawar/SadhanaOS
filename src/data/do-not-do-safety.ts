export type SafetyTempleDomain =
  | "Breath"
  | "Energy"
  | "Body"
  | "Teacher"
  | "Mind"
  | "Doctrine"
  | "Life";

export type SafetySeverity = "Pause" | "Teacher-Guided" | "Do-Not-DIY" | "Seek Support";

export type SafetyPrinciple = {
  title: string;
  body: string;
};

export type DoNotDoRule = {
  id: string;
  number: number;
  title: string;
  domain: SafetyTempleDomain;
  severity: SafetySeverity;
  doNot: string;
  why: string;
  saferReplacement: string[];
  stopSignals: string[];
  riverLinks: string[];
};

export type SafetyProtocol = {
  title: string;
  when: string;
  steps: string[];
};

export const SAFETY_TEMPLE_PRINCIPLES: SafetyPrinciple[] = [
  {
    title: "Safety is not fear; safety is the container for depth",
    body: "The path becomes powerful only when the seeker can carry power without violence, vanity, dissociation, or neglect of ordinary dharma.",
  },
  {
    title: "Advanced knowledge may be visible without becoming public instruction",
    body: "Sadhana OS can name rare practices and explain their place in the map while withholding activation formulas, forceful methods, and imitation sequences.",
  },
  {
    title: "Readiness decides practice, not curiosity",
    body: "A technique is not appropriate simply because it exists. Adhikara, teacher guidance, lifestyle stability, and psychological steadiness decide what can be practiced safely.",
  },
  {
    title: "The result of practice is clearer life, not a grander identity",
    body: "If practice increases secrecy, superiority, recklessness, manipulation, or inability to function, the path has become distorted and must be simplified.",
  },
];

export const DO_NOT_DO_RULES: DoNotDoRule[] = [
  {
    id: "force-kumbhaka",
    number: 1,
    title: "Do not force breath retention",
    domain: "Breath",
    severity: "Do-Not-DIY",
    doNot: "Do not hold the breath aggressively, chase retention numbers, imitate advanced ratios, or treat long kumbhaka as proof of spirituality.",
    why: "Forced retention can create panic, pressure, dizziness, agitation, insomnia, and egoic intensity. Mature stillness is not produced by violence against the breath.",
    saferReplacement: ["Natural breath awareness", "Longer exhale without strain", "Nadi shodhana without retention", "Bhramari if calming and suitable"],
    stopSignals: ["air hunger", "dizziness", "pressure in the head", "panic", "sleep disturbance"],
    riverLinks: ["Prana Vidya", "Daily Sadhana", "Adhikara", "Practice Safety"],
  },
  {
    id: "kundalini-chasing",
    number: 2,
    title: "Do not chase kundalini activation",
    domain: "Energy",
    severity: "Teacher-Guided",
    doNot: "Do not try to force energy upward, open chakras rapidly, provoke shaking, or interpret every sensation as awakening.",
    why: "Kundalini language belongs to protected subtle-body traditions. Chasing dramatic energy can destabilize sleep, mood, identity, sexuality, and ordinary functioning.",
    saferReplacement: ["Yama and niyama", "regular sleep and food", "gentle asana", "simple mantra", "grounded service"],
    stopSignals: ["uncontrolled shaking", "mania-like excitement", "dissociation", "sexual confusion", "inability to work or relate normally"],
    riverLinks: ["Prana Vidya", "Adhikara", "Spiritual Experiences", "Guru Discernment"],
  },
  {
    id: "advanced-kriya-video",
    number: 3,
    title: "Do not imitate advanced kriya from videos or fragments",
    domain: "Energy",
    severity: "Do-Not-DIY",
    doNot: "Do not copy formal kriya, shakti chalana, bandha-mudra sequences, or secret lineage methods from clips, PDFs, or online comments.",
    why: "Formal kriya is a complete transmission context, not a collection of movements. Missing prerequisites can turn subtle practice into nervous-system overload.",
    saferReplacement: ["Study the map", "build daily sequence", "use teacher-guided lanes", "keep practice simple until stable"],
    stopSignals: ["breath distress", "spinal pressure obsession", "insomnia", "fear after practice", "compulsive practice escalation"],
    riverLinks: ["Antar Kriya", "Adhikara", "Daily Sadhana", "Prana Vidya"],
  },
  {
    id: "strong-shatkarma",
    number: 4,
    title: "Do not attempt strong shatkarma from reading",
    domain: "Body",
    severity: "Teacher-Guided",
    doNot: "Do not attempt dhauti, basti, strong nauli, extreme kapalabhati, or intense cleansing because the text mentions purification.",
    why: "Cleansing is meant to support practice, not weaken the body. Strong purification can disturb digestion, hydration, pressure, and vitality when misused.",
    saferReplacement: ["tongue cleaning", "simple hygiene", "light diet discipline", "gentle movement", "teacher-guided cleansing only if appropriate"],
    stopSignals: ["weakness", "nausea", "bleeding", "breathlessness", "digestive pain"],
    riverLinks: ["Shatkarma", "Lifestyle Foundation", "Daily Sadhana", "Practice Safety"],
  },
  {
    id: "khechari-vajroli",
    number: 5,
    title: "Do not DIY exotic mudras",
    domain: "Energy",
    severity: "Do-Not-DIY",
    doNot: "Do not attempt khechari cutting/stretching, vajroli, sahajoli, amaroli, mahavedha, mahamudra, or mahabandha from public instructions.",
    why: "These practices are physically, energetically, psychologically, and ethically sensitive. Public curiosity is not initiation or readiness.",
    saferReplacement: ["chin or jnana mudra", "anjali mudra", "gentle mantra", "relaxed inner gaze without strain", "teacher-guided study of symbolism"],
    stopSignals: ["physical injury", "obsessive tongue/pelvic practice", "sexualized confusion", "head pressure", "secretive compulsion"],
    riverLinks: ["Mudra", "Bandha", "Prana Vidya", "Tantra Clarity"],
  },
  {
    id: "siddhi-chasing",
    number: 6,
    title: "Do not treat siddhis as the goal",
    domain: "Doctrine",
    severity: "Pause",
    doNot: "Do not practice to gain powers, impress others, prove attainment, read minds, heal everyone, or become spiritually superior.",
    why: "Siddhi fascination strengthens the subtle ego. The real path is liberation from misidentification, not acquisition of unusual capacity.",
    saferReplacement: ["vairagya", "bhakti", "service", "source-map study", "humility after experience"],
    stopSignals: ["grand claims", "need to display", "contempt for ordinary people", "obsession with 64 siddhis", "teacher worship based only on miracles"],
    riverLinks: ["Siddhi Map", "Dharana", "Dhyana", "Samadhi", "Sahaja Karma Yoga"],
  },
  {
    id: "fake-guru",
    number: 7,
    title: "Do not surrender discrimination to a teacher",
    domain: "Teacher",
    severity: "Seek Support",
    doNot: "Do not follow teachers who use fear, secrecy, sexual access, money pressure, isolation, humiliation, or miracle claims as proof of authority.",
    why: "Authentic guidance clarifies, stabilizes, and humbles. Manipulative authority creates dependency and may cause deep harm.",
    saferReplacement: ["slow observation", "lineage/source checking", "healthy boundaries", "community feedback", "leaving unsafe contexts"],
    stopSignals: ["pressure to keep secrets", "financial coercion", "sexual boundary crossing", "threats of spiritual punishment", "isolation from family or friends"],
    riverLinks: ["Guru Discernment", "Tantra Clarity", "Siddhi Map", "Practice Safety"],
  },
  {
    id: "practice-destabilized",
    number: 8,
    title: "Do not intensify when destabilized",
    domain: "Mind",
    severity: "Seek Support",
    doNot: "Do not increase pranayama, meditation duration, fasting, isolation, or mantra intensity when panic, dissociation, insomnia, or mania-like excitement is present.",
    why: "More practice is not always the remedy. Sometimes the dharmic action is food, sleep, grounding, medical care, or qualified mental-health support.",
    saferReplacement: ["stop advanced practice", "eat normally", "walk gently", "sleep", "speak to a grounded person", "seek clinical support if severe"],
    stopSignals: ["loss of ordinary functioning", "self-harm thoughts", "hearing commanding voices", "severe panic", "days without sleep"],
    riverLinks: ["Spiritual Experiences", "Adhikara", "Antaraya", "Practice Safety"],
  },
  {
    id: "extreme-tapas",
    number: 9,
    title: "Do not confuse tapas with self-violence",
    domain: "Life",
    severity: "Pause",
    doNot: "Do not use extreme fasting, sleep deprivation, pain endurance, social withdrawal, or harsh vows to prove sincerity.",
    why: "Tapas is disciplined purification, not hatred of the body. Violence toward the instrument becomes tamas disguised as austerity.",
    saferReplacement: ["moderate diet", "consistent sleep", "clean routine", "small vows kept honestly", "service and humility"],
    stopSignals: ["weakness", "obsessive purity", "irritability", "social collapse", "body shame"],
    riverLinks: ["Niyama", "Lifestyle Foundation", "Ahimsa", "Daily Sadhana"],
  },
  {
    id: "medical-bypass",
    number: 10,
    title: "Do not abandon medical or mental-health care",
    domain: "Life",
    severity: "Seek Support",
    doNot: "Do not replace emergency care, medication decisions, therapy, diagnosis, or clinical support with spiritual interpretation alone.",
    why: "Yoga can support life, but it is not a substitute for necessary care. Dharma includes using available help wisely.",
    saferReplacement: ["combine gentle practice with care", "tell qualified professionals about symptoms", "reduce intensity", "use practice as support, not replacement"],
    stopSignals: ["medical emergency", "severe depression", "psychosis-like symptoms", "self-harm thoughts", "danger to self or others"],
    riverLinks: ["Practice Safety", "Adhikara", "Grounding", "Do-Not-Do Temple"],
  },
  {
    id: "spiritual-bypass",
    number: 11,
    title: "Do not use non-duality to avoid responsibility",
    domain: "Mind",
    severity: "Pause",
    doNot: "Do not say ‘I am beyond karma, body, emotion, relationship, or ethics’ while avoiding apology, duty, healing, or repair.",
    why: "Vedantic language can become ego-defense if it does not express as humility, truthfulness, compassion, and service.",
    saferReplacement: ["make the apology", "do the duty", "feel the emotion without identity", "serve quietly", "return to yama"],
    stopSignals: ["cold detachment", "dismissal of others' pain", "broken promises", "ethical arrogance", "spiritual superiority"],
    riverLinks: ["Yama", "Karma Yoga", "Sacred Integration", "Sahaja"],
  },
  {
    id: "death-fear-control",
    number: 12,
    title: "Do not use death doctrine to create fear",
    domain: "Doctrine",
    severity: "Do-Not-DIY",
    doNot: "Do not predict afterlife outcomes, pressure dying people, invent death-door practices, or use karma/rebirth doctrine to blame suffering.",
    why: "Death doctrine is meant to purify life and deepen remembrance. Fear-based metaphysics is spiritual misuse.",
    saferReplacement: ["presence", "love", "respect for family tradition", "gentle mantra if welcomed", "practical support", "grief sensitivity"],
    stopSignals: ["frightening claims", "certainty about another soul", "ritual pressure", "victim blaming", "family conflict amplified by doctrine"],
    riverLinks: ["Death & Liberation", "Bhakti", "Karma", "Moksha"],
  },
];

export const SAFETY_TEMPLE_PROTOCOLS: SafetyProtocol[] = [
  {
    title: "Green Lane — continue gently",
    when: "Use when practice leaves you clearer, kinder, rested, functional, and steady.",
    steps: ["Keep the same simple routine for several weeks", "Do not add advanced methods just because you feel good", "Integrate through work, speech, food, and service"],
  },
  {
    title: "Amber Lane — simplify immediately",
    when: "Use when practice creates agitation, head pressure, emotional flooding, insomnia, or compulsive intensity.",
    steps: ["Stop advanced breath/energy practice", "Return to food, sleep, walking, gentle asana, and ordinary duties", "Consult a qualified teacher before resuming intensity"],
  },
  {
    title: "Red Lane — seek support",
    when: "Use when there is severe panic, dissociation, self-harm thoughts, psychosis-like symptoms, inability to function, or medical danger.",
    steps: ["Stop advanced practice", "Tell a trusted grounded person", "Seek qualified medical or mental-health support", "Use spirituality only as gentle support, not replacement care"],
  },
];

export const SAFETY_TEMPLE_MANTRA = [
  "Gentle is not weak.",
  "Simple is not shallow.",
  "Readiness is not delay.",
  "Guidance is not dependency.",
  "Safety is devotion to the path itself.",
];
