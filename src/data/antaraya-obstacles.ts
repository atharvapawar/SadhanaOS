export type ObstacleTone = "Body" | "Energy" | "Mind" | "Conduct" | "Stage";
export type RemedyLane = "Rest + Support" | "Simplify Practice" | "Ethical Repair" | "Study + Inquiry" | "Teacher Guidance";

export type AntarayaObstacle = {
  id: string;
  number: number;
  sanskrit: string;
  title: string;
  tone: ObstacleTone;
  essence: string;
  modernExpression: string[];
  notTheSameAs: string[];
  wiseResponse: string[];
  avoid: string[];
  remedyLane: RemedyLane;
  riverLinks: string[];
};

export type ConsequenceSignal = {
  title: string;
  sanskrit: string;
  meaning: string;
  response: string;
};

export type AntarayaProtocol = {
  title: string;
  when: string;
  steps: string[];
};

export const ANTARAYA_PRINCIPLES = [
  {
    title: "Obstacle is diagnosis, not identity",
    body: "When the river is blocked, the seeker does not need shame. The seeker needs to name the exact obstruction, reduce noise, and apply the right remedy.",
  },
  {
    title: "Do not force through the wrong gate",
    body: "Illness is not solved by more intensity. Doubt is not solved by breath retention. Laziness is not solved by fantasy. Each antaraya has its own medicine.",
  },
  {
    title: "Progress includes plateaus",
    body: "Alabdha-bhumikatva and anavasthitatva show that reaching and stabilizing a stage are different. Touching calmness is not the same as living from clarity.",
  },
  {
    title: "Safety is spiritual intelligence",
    body: "If an obstacle includes pain, panic, depression-like withdrawal, insomnia, dissociation, or inability to function, reduce practice and seek qualified support rather than spiritualizing distress.",
  },
];

export const ANTARAYA_OBSTACLES: AntarayaObstacle[] = [
  {
    id: "vyadhi",
    number: 1,
    sanskrit: "Vyadhi",
    title: "Illness or bodily imbalance",
    tone: "Body",
    essence: "The body is part of the instrument. When it is sick, depleted, injured, or dysregulated, practice must become healing and stabilizing rather than ambitious.",
    modernExpression: ["fatigue, pain, fever, injury, breath distress", "poor sleep, overtraining, poor digestion", "trying to meditate while the body is loudly asking for care"],
    notTheSameAs: ["lack of spirituality", "weak willpower", "proof that yoga is failing"],
    wiseResponse: ["reduce intensity", "return to sleep, food, medical care, and gentle movement", "use simple breath awareness or prayer instead of advanced practice"],
    avoid: ["forced pranayama", "strong inversions", "kumbhaka or bandha during illness", "spiritual guilt for resting"],
    remedyLane: "Rest + Support",
    riverLinks: ["Lifestyle Foundation", "Asana", "Pranayama"],
  },
  {
    id: "styana",
    number: 2,
    sanskrit: "Styana",
    title: "Mental dullness or stagnation",
    tone: "Mind",
    essence: "The mind becomes foggy, heavy, uninterested, and unable to engage the path even when the seeker knows practice is valuable.",
    modernExpression: ["burnout-like heaviness", "scrolling instead of study", "no curiosity, no energy, no inner brightness", "knowing the next step but not entering it"],
    notTheSameAs: ["deep peace", "samadhi", "healthy rest"],
    wiseResponse: ["make practice smaller and brighter", "use sunlight, walking, chanting, simple asana", "restart with a five-minute vow"],
    avoid: ["calling dullness non-attachment", "heavy philosophical study when the mind needs movement", "self-hatred"],
    remedyLane: "Simplify Practice",
    riverLinks: ["Niyama", "Daily Sadhana", "Dharana"],
  },
  {
    id: "samshaya",
    number: 3,
    sanskrit: "Samshaya",
    title: "Doubt that never becomes inquiry",
    tone: "Mind",
    essence: "Doubt is useful when it becomes viveka, study, and testing. It becomes an obstacle when it keeps the seeker permanently suspended without practice.",
    modernExpression: ["endless method comparison", "switching teachers every week", "never practicing long enough to know", "intellectual debate replacing sadhana"],
    notTheSameAs: ["healthy skepticism", "viveka", "asking good questions"],
    wiseResponse: ["choose one safe practice for a fixed period", "study one source deeply", "ask: what can I verify in conduct?"],
    avoid: ["blind belief", "cynicism", "collecting systems without transformation"],
    remedyLane: "Study + Inquiry",
    riverLinks: ["Right View", "Source Map", "Dharana"],
  },
  {
    id: "pramada",
    number: 4,
    sanskrit: "Pramada",
    title: "Carelessness or negligence",
    tone: "Conduct",
    essence: "The seeker knows better but becomes casual with food, sleep, speech, ethics, technique, guidance, or safety boundaries.",
    modernExpression: ["doing advanced breathwork from a short video", "ignoring pain or panic", "treating yama-niyama as optional", "mixing powerful methods without sequence"],
    notTheSameAs: ["relaxation", "freedom", "spontaneous sahaja living"],
    wiseResponse: ["restore discipline", "write the broken boundary clearly", "return to beginner-safe sequence"],
    avoid: ["spiritual bravado", "secret-technique hunger", "using tradition words to justify recklessness"],
    remedyLane: "Ethical Repair",
    riverLinks: ["Yama", "Niyama", "Readiness System"],
  },
  {
    id: "alasya",
    number: 5,
    sanskrit: "Alasya",
    title: "Laziness and inertia",
    tone: "Energy",
    essence: "Alasya is the inertia that resists even the clear next step. It is less philosophical than styana and more behavioral: the body-mind simply does not move.",
    modernExpression: ["postponing practice every day", "over-sleeping without refreshment", "comfort addiction", "waiting for perfect motivation"],
    notTheSameAs: ["needed rest", "illness recovery", "gentle pacing"],
    wiseResponse: ["make the first step extremely small", "stand up, wash face, light one lamp, sit for three minutes", "use tapas without aggression"],
    avoid: ["extreme plans after long inactivity", "self-insult", "mistaking fantasy planning for practice"],
    remedyLane: "Simplify Practice",
    riverLinks: ["Tapas", "Daily Sadhana", "Asana"],
  },
  {
    id: "avirati",
    number: 6,
    sanskrit: "Avirati",
    title: "Inability to withdraw from sensory pull",
    tone: "Conduct",
    essence: "The senses keep pulling consciousness outward, so the mind cannot gather enough force for pratyahara, dharana, and meditation.",
    modernExpression: ["phone compulsion", "food/sensory overindulgence", "sexual or entertainment over-stimulation", "practice followed by immediate distraction binge"],
    notTheSameAs: ["healthy enjoyment", "beauty", "embodied life"],
    wiseResponse: ["reduce one sensory leak", "protect morning and night windows", "practice aparigraha and brahmacharya gently"],
    avoid: ["repression", "shame", "violent renunciation", "pretending overstimulation has no cost"],
    remedyLane: "Ethical Repair",
    riverLinks: ["Brahmacharya", "Pratyahara", "Lifestyle Foundation"],
  },
  {
    id: "bhranti-darshana",
    number: 7,
    sanskrit: "Bhranti Darshana",
    title: "False perception or mistaken seeing",
    tone: "Mind",
    essence: "The seeker mistakes imagination, fear, ideology, spiritual pride, or partial experience for truth. This is one of the most dangerous subtle obstacles.",
    modernExpression: ["declaring enlightenment after one experience", "interpreting every sensation as kundalini", "believing inner imagery must be obeyed", "projecting guru status onto oneself or another"],
    notTheSameAs: ["intuition", "scriptural insight", "symbolic imagination used humbly"],
    wiseResponse: ["slow down", "test through ethics and conduct", "seek grounded feedback", "return to source-map and teacher discernment"],
    avoid: ["public claims", "miracle marketing", "ignoring ordinary feedback", "intensifying energy practice"],
    remedyLane: "Teacher Guidance",
    riverLinks: ["Spiritual Experiences", "Guru Discernment", "Siddhi Map"],
  },
  {
    id: "alabdha-bhumikatva",
    number: 8,
    sanskrit: "Alabdha Bhumikatva",
    title: "Inability to reach the next stage",
    tone: "Stage",
    essence: "The seeker practices but cannot stabilize the next bhumi or level. This calls for diagnosis, not despair.",
    modernExpression: ["same distraction for months", "no depth in meditation", "body blocks breath practice", "ethical/lifestyle gap keeps interrupting inner work"],
    notTheSameAs: ["permanent failure", "lack of grace", "proof the path is wrong"],
    wiseResponse: ["look one stage earlier", "repair the missing foundation", "simplify the goal", "ask what prerequisite is absent"],
    avoid: ["jumping to more advanced methods", "abandoning foundations", "comparing yourself to others"],
    remedyLane: "Study + Inquiry",
    riverLinks: ["Roadmap", "Readiness System", "Daily Sadhana"],
  },
  {
    id: "anavasthitatva",
    number: 9,
    sanskrit: "Anavasthitatva",
    title: "Instability after reaching a stage",
    tone: "Stage",
    essence: "A stage or state is reached but cannot be maintained. This is common after calmness, witness glimpses, absorption, or devotional openings.",
    modernExpression: ["one deep meditation then weeks of instability", "peace during retreat but reactivity at home", "clarity in practice but anger in relationships", "glimpse becomes memory and identity"],
    notTheSameAs: ["fake experience", "total failure", "losing the path"],
    wiseResponse: ["integrate through ordinary life", "reduce display", "strengthen abhyasa-vairagya", "test in speech, money, desire, criticism, fatigue"],
    avoid: ["chasing the old state", "telling attainment stories", "adding more intensity to recreate it"],
    remedyLane: "Teacher Guidance",
    riverLinks: ["Dhyana", "Samadhi", "Sacred Integration", "Sahaja Karma Yoga"],
  },
];

export const CONSEQUENCE_SIGNALS: ConsequenceSignal[] = [
  {
    title: "Suffering or distress",
    sanskrit: "Duhkha",
    meaning: "The obstacle has begun to disturb the whole mind-body field, not just the practice session.",
    response: "Reduce complexity, restore lifestyle, and seek support if distress is strong or persistent.",
  },
  {
    title: "Mental heaviness or depression-like contraction",
    sanskrit: "Daurmanasya",
    meaning: "The mind loses brightness and confidence; practice feels impossible or pointless.",
    response: "Do not force advanced meditation. Use small embodied action, sunlight, support, and gentle rhythm.",
  },
  {
    title: "Body tremor or agitation",
    sanskrit: "Angamejayatva",
    meaning: "The body shows the disturbance directly through restlessness, shaking, pressure, or inability to sit comfortably.",
    response: "Ground through walking, food, rest, and simple asana. Avoid energy-intensifying methods.",
  },
  {
    title: "Disturbed inhalation and exhalation",
    sanskrit: "Shvasa-Prashvasa",
    meaning: "Breath becomes rough, strained, anxious, or irregular, showing that prana-mind is not ready for intensity.",
    response: "Return to natural breath observation and gentle exhale lengthening; avoid retention and force.",
  },
];

export const ANTARAYA_PROTOCOLS: AntarayaProtocol[] = [
  {
    title: "One-obstacle diagnosis",
    when: "When practice collapses or becomes confused.",
    steps: ["Name the strongest obstacle", "Stop blaming yourself", "Choose one corrective action", "Repeat for seven days before changing methods"],
  },
  {
    title: "Foundation rewind",
    when: "When the next stage does not open despite effort.",
    steps: ["Move one stage earlier", "repair sleep, food, ethics, or body stability", "shorten the practice", "resume only when steadiness returns"],
  },
  {
    title: "Safety stop",
    when: "When obstacles produce panic, insomnia, dissociation, strong body pressure, or loss of functioning.",
    steps: ["Stop advanced practice", "eat and sleep normally", "walk and speak with grounded people", "seek qualified teacher or medical/mental-health support if severe"],
  },
];
