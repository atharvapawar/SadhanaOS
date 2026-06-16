
export const PRESCRIPTION_ENGINE_THESIS = {
  title: "Sadhana OS Prescription Engine",
  subtitle: "The action-selection brain that converts diagnosis into the next correct practice.",
  body:
    "Technique becomes potent only when it is matched to the real obstruction. The prescription engine reads guna, kosha, granthi, ego, witness depth, and current capacity so the practitioner receives the minimum effective dose that actually transforms.",
  principle:
    "Prescribe for the bottleneck, not for the fantasy of the stage the seeker wants to inhabit.",
  flow: [
    "Read current state",
    "Identify the dominant obstruction",
    "Select the matching engine",
    "Set dose, sequence, and contraindications",
    "Review the change and adjust",
  ],
} as const;

export const PRESCRIPTION_GATES = [
  {
    name: "Obstruction first",
    rule: "Solve the strongest bottleneck before adding subtle technique.",
    examples: ["High tamas", "High rajas", "Weak witness", "Integration failure"],
  },
  {
    name: "Minimum effective dose",
    rule: "Use the smallest practice load that reliably shifts the condition.",
    examples: ["shorter sessions", "fewer techniques", "slower progression", "clear review cycles"],
  },
  {
    name: "Sequence before intensity",
    rule: "Stability of body and prana comes before force, retention, or advanced intensifiers.",
    examples: ["asana before pranayama", "pranayama before bandha", "witness before inquiry spike"],
  },
  {
    name: "Integration after insight",
    rule: "Any deep state must survive ordinary life, relationships, work, and responsibility.",
    examples: ["karma yoga", "speech restraint", "service", "humble repetition"],
  },
] as const;

export const PRESCRIPTION_RULE_MATRIX = [
  {
    condition: "High tamas",
    diagnosis: ["dullness", "avoidance", "sleepiness", "body heaviness"],
    primaryGoal: "restore wakefulness and follow-through",
    prescription: ["tapas", "dynamic asana", "sunlight", "clean routine", "responsibility"],
    amplifiers: ["short mantra", "surya-style practice", "seva"],
    avoid: ["long still sitting", "dreamy inwardness", "forced subtle work"],
    review: "Reassess after 7 days of consistent activation.",
  },
  {
    condition: "High rajas",
    diagnosis: ["agitation", "craving", "comparison", "performance", "over-optimization"],
    primaryGoal: "settle the nervous system and reduce chasing",
    prescription: ["nadi shodhana", "gentle pranayama", "mantra japa", "bhakti", "simplification"],
    amplifiers: ["silence", "devotional repetition", "structured schedule"],
    avoid: ["stacking techniques", "forceful breathwork", "obsession with results"],
    review: "Reassess after 5–10 days and reduce stimulation if agitation persists.",
  },
  {
    condition: "Strong sattva with attachment",
    diagnosis: ["clarity", "purity pride", "subtle superiority", "identity as the good seeker"],
    primaryGoal: "prevent clarity from hardening into ego",
    prescription: ["self inquiry", "karma yoga", "ordinary duties", "humility", "relational honesty"],
    amplifiers: ["satsang", "study", "transparent service"],
    avoid: ["purity performance", "attainment collecting", "teacher comparison"],
    review: "Reassess after one week of ordinary-life integration.",
  },
  {
    condition: "Prana strong, witness weak",
    diagnosis: ["energy sensitivity", "experience chasing", "identity in subtle states"],
    primaryGoal: "shift from energy fascination to stable observation",
    prescription: ["witness practice", "pratyahara", "soft mantra", "restraint", "simpler breath"],
    amplifiers: ["silent sitting", "self inquiry", "compassion"],
    avoid: ["more forceful pranayama", "kundalini escalation", "subtle-tech escalation"],
    review: "Use the witness score, not the peak experience, as the progress marker.",
  },
  {
    condition: "Witness stable, integration weak",
    diagnosis: ["calm observer", "ordinary life inconsistency", "spiritual isolation"],
    primaryGoal: "make realization usable in speech, work, and relationship",
    prescription: ["karma yoga", "service", "speech restraint", "humility", "routine"],
    amplifiers: ["bhakti", "family/relationship accountability", "simple chores"],
    avoid: ["meditation elitism", "withdrawal from responsibility", "state worship"],
    review: "Check whether the practice makes the practitioner kinder and more reliable.",
  },
  {
    condition: "Witness stable, life not yet sahaja",
    diagnosis: ["clarity", "reliability gaps", "self-conscious effort"],
    primaryGoal: "stabilize realization into unforced ordinary life",
    prescription: ["sahaja living", "service", "humility", "speech cleanliness", "routine"],
    amplifiers: ["bhakti", "silent abidance", "ordinary chores"],
    avoid: ["finality claims", "state worship", "life avoidance"],
    review: "Check whether awareness remains kind and steady in ordinary pressure.",
  },
  {
    condition: "Advanced intensifier requested too early",
    diagnosis: ["impatience", "comparison", "lineage hunger", "shortcut seeking"],
    primaryGoal: "protect the instrument and delay escalation",
    prescription: ["return to foundation", "stabilize body and prana", "build witness depth"],
    amplifiers: ["guru study", "shastra", "patient repetition"],
    avoid: ["forced kumbhaka", "khechari attempts", "DIY kundalini", "siddhi chasing"],
    review: "Do not unlock advanced intensifiers until the prerequisite layer matures.",
  },
] as const;

export const PRESCRIPTION_DOSING = [
  {
    stage: "Daily",
    guidance: "Choose one core practice, one amplifier, and one integration act. Keep the stack small enough to repeat cleanly.",
  },
  {
    stage: "Weekly",
    guidance: "Review the dominant obstruction, adjust dose, and remove practices that are only feeding identity.",
  },
  {
    stage: "Monthly",
    guidance: "Check whether the practitioner is moving up the ladder or merely refining the same old blockage.",
  },
  {
    stage: "Long horizon",
    guidance: "Promote practices only when the lower layer has become reliable, not merely interesting.",
  },
] as const;

export const PRESCRIPTION_OUTPUT_TEMPLATE = [
  "Current condition: the dominant bottleneck and the most relevant scores.",
  "Primary goal: the next transformation the system should achieve.",
  "Daily core: 1–3 practices with exact order and rough dose.",
  "Amplifier: one force multiplier, not a dozen side quests.",
  "Avoid: what will make the condition worse or create spiritual inflation.",
  "Review: the time window for reassessment and next adjustment.",
] as const;

export const PRESCRIPTION_PATHS = [
  {
    title: "Body → Prana",
    description: "When body weakness or tamas is dominant, stabilize the vessel before subtle breath work.",
    sequence: ["lifestyle", "asana", "shatkarma", "gentle pranayama"],
  },
  {
    title: "Prana → Mind",
    description: "When prana is workable, use breath and sound to refine attention and inwardization.",
    sequence: ["nadi shodhana", "mantra", "pratyahara", "dharana"],
  },
  {
    title: "Mind → Witness",
    description: "When attention can hold, turn observation into a stable faculty and stop over-identifying with content.",
    sequence: ["witness practice", "self inquiry", "dhyana"],
  },
  {
    title: "Witness → Integration → Sahaja",
    description: "When insight survives ordinary life, the final move is stabilization without specialness.",
    sequence: ["karma yoga", "service", "sacred speech", "sahaja living"],
  },
] as const;
