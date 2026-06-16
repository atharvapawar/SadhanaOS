import { GUNA_ENGINE, KOSHA_DIAGNOSTICS, GRANTHI_MAP, EGO_MAP, STAGE_ASCENT, HUMAN_KERNEL_THESIS } from "@/data/human-architecture";

export const DIAGNOSTIC_ENGINE_THESIS = {
  title: "Sadhana OS Diagnostic Engine",
  subtitle: "A living intelligence layer for choosing the right practice at the right depth.",
  body:
    "Technique without diagnosis is only partial intelligence. The path becomes truly adaptive when guna, kosha, granthi, ego, witness, and readiness are read together before any prescription is made.",
  principle:
    "Never prescribe the highest technique a practitioner desires; prescribe the next correct transformation the practitioner can actually metabolize.",
  flow: [
    "Observe the current state",
    "Identify the dominant obstruction",
    "Match the appropriate engine",
    "Translate diagnosis into a prescription",
    "Dose the practice conservatively",
    "Track the change in body, prana, mind, identity, and integration",
  ],
} as const;

export const DIAGNOSTIC_LANES = [
  {
    title: "Guna Engine",
    layer: "Operating state",
    whyItMatters:
      "Tamas, rajas, sattva, and transcendence describe the immediate climate in which practice is either absorbed or distorted.",
    diagnosticQuestions: [
      "Is the practitioner heavy, dull, and avoidant?",
      "Is the practitioner agitated, ambitious, and restless?",
      "Is clarity present but now becoming an object of pride?",
      "Is there unforced balance, humility, and non-clinging?",
    ],
    correctiveBias: {
      tamas: "Increase tapas, movement, sunlight, responsibility, and practical discipline.",
      rajas: "Increase breath softness, mantra, devotion, simplification, and silence.",
      sattva: "Increase inquiry, service, and relational accountability so clarity does not harden into identity.",
      transcendence: "Protect sahaja through ordinary life, humility, and continued embodiment.",
    },
    linkedPractice: GUNA_ENGINE.map((g) => g.name),
  },
  {
    title: "Kosha Engine",
    layer: "Vehicle maturity",
    whyItMatters:
      "Every sheath matures differently. A practitioner may be strong in mind yet weak in prana, or calm in prana yet crude in ethics.",
    diagnosticQuestions: [
      "Is the body stable enough to sit without constant interruption?",
      "Is prana balanced or volatile?",
      "Can thoughts be observed without immediate identification?",
      "Has identity become transparent enough for witness to stabilize?",
      "Is bliss present without clinging?",
    ],
    correctiveBias: {
      annamaya: "Stabilize body, food, sleep, and posture.",
      pranamaya: "Regulate breath, current, and subtle vitality.",
      manomaya: "Withdraw senses and train one-pointed attention.",
      vijnanamaya: "Refine discernment and dissolve egoic self-models.",
      anandamaya: "Let stillness become ordinary and unpossessive.",
    },
    linkedPractice: KOSHA_DIAGNOSTICS.map((k) => k.name),
  },
  {
    title: "Granthi Engine",
    layer: "Bottleneck knots",
    whyItMatters:
      "Most plateaus are not random; they occur where body attachment, emotional attachment, or spiritual identity is still knot-like.",
    diagnosticQuestions: [
      "Is the seeker still centered in fear, comfort, and survival?",
      "Is emotional dependency or craving dominating practice?",
      "Is subtle attainment identity stronger than surrender?",
    ],
    correctiveBias: {
      brahma: "Use tapas, routine, body discipline, and ethical simplification.",
      vishnu: "Use bhakti, karma yoga, pratyahara, and steadier breath.",
      rudra: "Use self-inquiry, surrender, and nondual clarity.",
    },
    linkedPractice: GRANTHI_MAP.map((g) => g.name),
  },
  {
    title: "Ego Engine",
    layer: "Identity defense",
    whyItMatters:
      "The ego changes costume as practice deepens. The system must detect gross ego, moral ego, spiritual ego, witness ego, and liberation ego.",
    diagnosticQuestions: [
      "What identity is being defended?",
      "What does the practitioner need to be true about themselves?",
      "Does the practitioner want to be seen as pure, awake, special, or free?",
      "Is the witness itself becoming a new badge of superiority?",
    ],
    correctiveBias: {
      gross: "Ethics, humility, and honest responsibility.",
      moral: "Service, accountability, and softened judgment.",
      spiritual: "Ordinary duties, relationship, and selfless action.",
      witness: "Heartfulness, compassion, and transparent humility.",
      causal: "Deeper inquiry, surrender, and continued integration.",
    },
    linkedPractice: EGO_MAP.map((e) => e.type),
  },
  {
    title: "Witness Engine",
    layer: "Disidentification depth",
    whyItMatters:
      "Witnessing is not only a state; it is a developmental faculty that can be trained, stabilized, and then transcended into nondual recognition.",
    diagnosticQuestions: [
      "Can thoughts be noticed as objects rather than identity?",
      "Does the observer remain through activity, stress, and relationship?",
      "Is the witness continuous, or only present in meditation?",
      "Has the witness itself become transparent?",
    ],
    correctiveBias: {
      stage1: "Reduce stimulation and build the capacity to notice.",
      stage2: "Strengthen regular observation in daily life.",
      stage3: "Stabilize witnessing across changing states.",
      stage4: "Allow witness and object to soften into nondual recognition.",
      stage5: "Protect effortless awareness through ordinary life.",
    },
    linkedPractice: STAGE_ASCENT.map((s) => s.title),
  },
] as const;

export const DIAGNOSTIC_PRESCRIPTION_RULES = [
  {
    condition: "High tamas + weak body + sleepy meditation",
    prescription:
      "Reduce overload, increase sunlight and movement, simplify the diet and routine, and rebuild stable body-practice before subtle methods.",
  },
  {
    condition: "High rajas + scattered attention + anxious ambition",
    prescription:
      "Use soft pranayama, mantra, silence, and devotional steadiness; cut excess stimulation before adding technique.",
  },
  {
    condition: "Strong sattva + pride + subtle comparison",
    prescription:
      "Add karma yoga, humility, and self-inquiry so clarity does not become a new identity.",
  },
  {
    condition: "Strong prana + weak witness",
    prescription:
      "Do not intensify energy work first; shift attention into observation, witness training, and discernment.",
  },
  {
    condition: "Good witnessing + weak integration",
    prescription:
      "Reduce specialness, increase daily service, relationship honesty, and mundane responsibility.",
  },
  {
    condition: "Spiritual experiences without stability",
    prescription:
      "Treat the experience as data, not attainment; ground the body, regulate sleep, and keep the practice simple.",
  },
] as const;

export const DIAGNOSTIC_STATE_PROFILE = [
  {
    stage: "Body identification",
    reads: "The body is still the main center of concern.",
    bestNextMove: "Stabilize lifestyle, ethics, posture, and cleansing.",
  },
  {
    stage: "Pranic awareness",
    reads: "Energy is now visible, but may be unstable, excessive, or blocked.",
    bestNextMove: "Regulate breath, avoid force, and keep pranic methods conservative.",
  },
  {
    stage: "Mental mastery",
    reads: "Attention can be trained, but the sensory field still needs inwardization.",
    bestNextMove: "Strengthen pratyahara, mantra, and steady dharana.",
  },
  {
    stage: "Witness consciousness",
    reads: "The observer has become accessible, but ego can hijack the identity of witness.",
    bestNextMove: "Deepen inquiry and compassion while guarding against superiority.",
  },
  {
    stage: "Meditative absorption",
    reads: "Concentration and absorption are possible, but clinging may still occur.",
    bestNextMove: "Let flow mature without chasing bliss or trance.",
  },
  {
    stage: "Sahaja living",
    reads: "Awareness remains unforced in ordinary life, work, and relationship without needing a special state first.",
    bestNextMove: "Protect the container through humility, service, and continued embodiment.",
  },
] as const;

export const DIAGNOSTIC_USAGE = [
  "Read the broadest obstruction first, not the most impressive experience.",
  "Match the practice to the layer that is actually immature.",
  "Use teacher-guided intensifiers only after the base instrument is steady.",
  "Recheck the profile regularly because the dominant obstruction changes over time.",
] as const;
