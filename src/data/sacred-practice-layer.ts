export type SacredPracticePrinciple = {
  title: string;
  body: string;
};

export type SacredPracticeElement = {
  id: string;
  title: string;
  sanskrit: string;
  essence: string;
  practiceRole: string;
  safeEntry: string;
  deeperUnderstanding: string;
  distortionToAvoid: string;
};

export type SacredPracticeSequenceStep = {
  title: string;
  duration: string;
  intention: string;
  simpleForm: string;
  depth: string;
  safety: string;
};

export const SACRED_PRACTICE_PRINCIPLES: SacredPracticePrinciple[] = [
  {
    title: "Offering softens technique",
    body:
      "A purely technical path can become dry, ambitious, or self-improving in an egoic way. Puja, japa, sankalpa, seva, and gratitude turn practice into offering so the heart remains humble while the mind and prana become refined.",
  },
  {
    title: "Ritual is embodied remembrance",
    body:
      "Sacred practice uses body, speech, scent, light, sound, food, gesture, and attention to repeatedly orient the whole person toward the Divine, Dharma, Atman, or the highest aim. It is not superstition when it is practiced with clarity and humility.",
  },
  {
    title: "Bhakti protects power from pride",
    body:
      "As pranayama, mantra, mudra, tantra, siddhi doctrine, or subtle perception become interesting, devotion keeps the seeker from turning knowledge into display. Bhakti makes power bow to love, service, and surrender.",
  },
  {
    title: "Daily life becomes yajna",
    body:
      "The highest sacred practice is not only what happens at an altar. Food, speech, work, relationship, study, service, money, and difficulty can become yajna when offered without selfish grasping and performed with dharma.",
  },
] as const;

export const SACRED_PRACTICE_ELEMENTS: SacredPracticeElement[] = [
  {
    id: "sankalpa",
    title: "Sankalpa",
    sanskrit: "Sacred Intention",
    essence: "The purified inner orientation that tells practice why it exists.",
    practiceRole: "Placed before formal sadhana so technique is guided by dharma, humility, and the longing for clarity rather than restlessness or ambition.",
    safeEntry: "Use one simple sentence: ‘May this practice purify body, speech, mind, and action for truth, service, and remembrance.’",
    deeperUnderstanding: "Sankalpa is not egoic manifestation. It is will aligned with dharma, surrender, and spiritual maturation.",
    distortionToAvoid: "Do not use sankalpa as magical demand, control fantasy, or bargaining with the Divine.",
  },
  {
    id: "puja",
    title: "Puja",
    sanskrit: "Sacred Offering / Worship",
    essence: "A devotional act of honoring the Divine through attention, gesture, light, fragrance, mantra, food, and reverence.",
    practiceRole: "Puja trains the senses to return to sacred orientation instead of scattering outward. It gives the heart a stable devotional rhythm.",
    safeEntry: "Keep a clean space, light a lamp, offer water or a flower, bow, and sit for one minute of sincere remembrance.",
    deeperUnderstanding: "Traditional puja can become a full ritual technology involving invocation, offering, mantra, nyasa, mudra, arati, and prasada, but public Sadhana OS keeps the beginner layer simple.",
    distortionToAvoid: "Do not turn puja into fear, transaction, social status, or mechanical performance without inner presence.",
  },
  {
    id: "japa",
    title: "Japa",
    sanskrit: "Mantra Repetition",
    essence: "The steady repetition of sacred sound so speech, mind, breath, and memory become purified by one current.",
    practiceRole: "Japa connects the Mantra wing to daily life. It gives the wandering mind one sacred groove to return to.",
    safeEntry: "Use a simple, publicly safe mantra such as Om, So’ham, or a devotional name you sincerely respect. Repeat gently without strain.",
    deeperUnderstanding: "Japa can move from audible repetition to whisper, mental repetition, and eventually silent remembrance. Initiatory mantras belong to lineage guidance.",
    distortionToAvoid: "Do not collect many mantras for excitement. One mantra practiced humbly is deeper than many mantras practiced restlessly.",
  },
  {
    id: "yajna",
    title: "Yajna",
    sanskrit: "Offering / Sacrifice Principle",
    essence: "The transformation of action into offering.",
    practiceRole: "Yajna links sacred practice to karma yoga: work is no longer only for ego, reward, praise, fear, or control.",
    safeEntry: "Before one duty, pause and inwardly offer the action: ‘May this be done cleanly, honestly, and for the welfare of the whole.’",
    deeperUnderstanding: "Fire ritual is one form of yajna, but the principle is broader: breath, food, service, speech, study, and duty can all become offerings.",
    distortionToAvoid: "Do not perform fire rituals or complex rites without correct knowledge, safety, and tradition-specific guidance.",
  },
  {
    id: "vrata",
    title: "Vrata",
    sanskrit: "Sacred Vow / Disciplined Observance",
    essence: "A chosen discipline that protects intention through time.",
    practiceRole: "Vrata turns inspiration into structure: a daily mantra count, a food discipline, a truthfulness commitment, or a service rhythm.",
    safeEntry: "Choose one small vow for seven days, such as no harsh speech before breakfast, one mala of japa, or one daily act of service.",
    deeperUnderstanding: "Traditional vrata can be connected to deity, lunar day, fasting, pilgrimage, or ritual observance. Sadhana OS keeps it gentle and non-extreme for public practice.",
    distortionToAvoid: "Do not use vows to punish the body, inflate identity, hide eating disorder patterns, or impress others.",
  },
  {
    id: "arati",
    title: "Arati",
    sanskrit: "Offering of Light",
    essence: "The symbolic return of light to the source of light.",
    practiceRole: "Arati closes or centers practice with visible remembrance: the flame represents clarity, devotion, and the presence of the sacred.",
    safeEntry: "Use a safe lamp or candle only where appropriate; a simple bow to light is enough if fire is not safe.",
    deeperUnderstanding: "In temple and home contexts, arati can include song, bell, flame, incense, and communal devotion. Its essence is reverent offering, not spectacle.",
    distortionToAvoid: "Do not handle flame carelessly or turn sacred light into performance for attention.",
  },
  {
    id: "prasada",
    title: "Prasada",
    sanskrit: "Grace / Blessed Offering",
    essence: "What is received back after offering — food, circumstance, result, or grace accepted with humility.",
    practiceRole: "Prasada trains the mind to receive outcomes without arrogance in success or collapse in difficulty.",
    safeEntry: "Before eating, pause with gratitude. After action, receive the result as material for learning rather than egoic victory or defeat.",
    deeperUnderstanding: "Prasada is not only temple food. It is a worldview of receiving life as grace while still acting responsibly and ethically.",
    distortionToAvoid: "Do not use prasada language to accept abuse, neglect responsibility, or deny practical action.",
  },
  {
    id: "seva",
    title: "Seva",
    sanskrit: "Selfless Service",
    essence: "Action offered for the welfare of others without superiority, display, or hidden demand.",
    practiceRole: "Seva grounds bhakti and jnana. It reveals whether realization is entering hands, speech, money, time, and relationships.",
    safeEntry: "Do one small useful act daily without announcing it: clean, help, teach, feed, listen, donate, protect, or repair.",
    deeperUnderstanding: "Seva is karma yoga with a devotional heart. It purifies the doer by reducing self-importance and expanding care.",
    distortionToAvoid: "Do not use service to avoid personal boundaries, seek praise, control others, or create spiritual debt.",
  },
  {
    id: "ishta-devata",
    title: "Ishta Devata",
    sanskrit: "Chosen Divine Form",
    essence: "The sacred form or name through which the heart most naturally relates to the Divine.",
    practiceRole: "Ishta Devata personalizes devotion without denying the universal. It gives love a doorway.",
    safeEntry: "Approach through respect, simple prayer, reading, kirtan, or a public mantra. Let devotion mature naturally.",
    deeperUnderstanding: "Formal deity sadhana, initiated mantra, nyasa, yantra, and ritual worship require tradition-specific guidance and should not be improvised from internet fragments.",
    distortionToAvoid: "Do not project fantasy, possessiveness, superiority, or sectarian contempt onto the chosen form.",
  },
  {
    id: "bhakti",
    title: "Bhakti",
    sanskrit: "Devotion / Loving Surrender",
    essence: "The melting of ego-centered practice into love, remembrance, humility, and trust.",
    practiceRole: "Bhakti completes technique by turning the practitioner from self-obsession toward relationship with the Divine, guru-tattva, truth, life, and all beings.",
    safeEntry: "Sing, bow, repeat a name, offer gratitude, serve someone, or simply sit with the feeling: ‘May I remember what is sacred.’",
    deeperUnderstanding: "Bhakti can coexist with karma yoga, jnana, raja yoga, and tantra. It is not anti-intellectual; it purifies the heart so knowledge becomes warm and action becomes clean.",
    distortionToAvoid: "Do not confuse devotion with dependency, blind surrender, emotional intoxication, or tolerating manipulation.",
  },
];

export const SACRED_PRACTICE_SEQUENCE: SacredPracticeSequenceStep[] = [
  {
    title: "Clean the field",
    duration: "1–3 min",
    intention: "Make the space and body feel worthy of attention.",
    simpleForm: "Clear the seat, wash hands/face if useful, sit with an upright but soft posture.",
    depth: "External order supports internal order; the altar is also the mind-field.",
    safety: "No compulsive purity. Cleanliness should calm the system, not create anxiety.",
  },
  {
    title: "Invoke sankalpa",
    duration: "30–60 sec",
    intention: "Align will with dharma and humility.",
    simpleForm: "State one sincere intention for clarity, service, steadiness, and remembrance.",
    depth: "Sankalpa converts scattered desire into conscious direction.",
    safety: "Avoid grand claims, power-seeking, or demand-based manifestation language.",
  },
  {
    title: "Offer light or bow",
    duration: "1–2 min",
    intention: "Let the body participate in devotion.",
    simpleForm: "Light a lamp safely, or bow inwardly if flame is not appropriate.",
    depth: "Arati symbolizes returning attention to the source of light and awareness.",
    safety: "Use fire safely; no ritual is required when conditions are not safe.",
  },
  {
    title: "Japa or sacred remembrance",
    duration: "3–15 min",
    intention: "Unify speech, breath, and mind through one current.",
    simpleForm: "Repeat a simple mantra gently, aloud or mentally, without strain.",
    depth: "Japa gradually changes the mind's default groove from noise to remembrance.",
    safety: "Do not chase visions, sensations, or fast results. Keep mantra steady and humble.",
  },
  {
    title: "Silent receiving",
    duration: "1–5 min",
    intention: "Let offering become listening.",
    simpleForm: "Sit quietly after mantra or prayer. Receive the practice without grabbing at experience.",
    depth: "The shift from doing to receiving prepares the heart for dhyana and prasada-buddhi.",
    safety: "Stay grounded. If silence becomes heavy, open the eyes and return to breath or body.",
  },
  {
    title: "Seva resolve",
    duration: "30 sec",
    intention: "Carry practice into life.",
    simpleForm: "Choose one concrete act of service, honesty, kindness, study, or restraint for the day.",
    depth: "The altar extends into action; karma yoga becomes the proof of devotion.",
    safety: "Service should not violate healthy boundaries or replace needed rest and care.",
  },
];

export const SACRED_PRACTICE_LANES = [
  {
    lane: "Open / Beginner-Safe",
    items: ["simple prayer", "gratitude", "lamp or bow", "public mantra", "small seva", "gentle sankalpa"],
  },
  {
    lane: "Practice with Care",
    items: ["vrata", "fasting-related observance", "daily japa count", "home altar discipline", "emotionally intense bhakti"],
  },
  {
    lane: "Teacher / Tradition-Guided",
    items: ["deity-specific mantra", "formal puja paddhati", "homa / fire ritual", "nyasa", "yantra worship", "initiated vrata"],
  },
  {
    lane: "Do-Not-DIY",
    items: ["rituals for control over others", "fear-based remedies", "sexualized ritual", "occult power rites", "paid miracle promises"],
  },
] as const;

export const SACRED_PRACTICE_DISTORTIONS = [
  {
    mistaken: "Ritual works only if every detail is perfect.",
    clearer: "Care matters, but fear-based perfectionism blocks devotion. Start simple, clean, and sincere.",
  },
  {
    mistaken: "Bhakti means blind surrender to a person.",
    clearer: "Bhakti is devotion to the sacred; it should strengthen discrimination, dignity, and dharma.",
  },
  {
    mistaken: "Yajna is only fire ritual.",
    clearer: "Fire ritual is one form; the deeper principle is offering action without selfish grasping.",
  },
  {
    mistaken: "Prasada means passively accepting everything.",
    clearer: "Prasada-buddhi receives outcomes with humility while still acting wisely, setting boundaries, and seeking help when needed.",
  },
] as const;

export const SACRED_PRACTICE_PROTECTED_BOUNDARIES = [
  "Do not improvise complex deity rituals, homa, nyasa, yantra worship, or initiated mantra from scattered online instructions.",
  "Do not use ritual for manipulation, control, curse, revenge, miracle marketing, or superiority.",
  "Do not let fasting, vrata, or austerity damage health, sleep, work, relationships, or mental stability.",
  "Do not tolerate guru, priest, or community pressure that uses fear, secrecy, money, sexuality, or miracle claims to override discernment.",
  "Do not replace medical, legal, or mental-health care with ritual promises.",
] as const;

export const SACRED_PRACTICE_INTEGRATION = [
  "Before food: gratitude and moderation.",
  "Before work: offer the action, release the result, keep quality high.",
  "Before speech: ask whether it is true, useful, kind, and timely.",
  "Before study: ask for clarity rather than superiority.",
  "Before sleep: offer the day, receive mistakes as learning, and rest without self-punishment.",
] as const;
