export type ConsciousnessState = {
  id: string;
  title: string;
  sanskrit: string;
  aumCorrespondence: string;
  ordinaryExperience: string;
  mandukyaLens: string;
  practiceInsight: string;
  confusionToAvoid: string;
};

export type ConsciousnessInquiry = {
  title: string;
  prompt: string;
  safeBoundary: string;
};

export const CONSCIOUSNESS_STATES_PRINCIPLES = [
  {
    title: "The Mandukya map is for recognition, not state-chasing",
    body:
      "Waking, dream, deep sleep, and turiya are used as a mirror for inquiry into awareness. Sadhana OS does not turn turiya into a dramatic experience to hunt; it points toward the witnessing ground that is present through all changing states.",
  },
  {
    title: "AUM is a consciousness map, not only a sound",
    body:
      "A corresponds to waking, U to dream, M to deep sleep, and the silence beyond the sound points to turiya. The mantra becomes a contemplative doorway into the structure of experience.",
  },
  {
    title: "Sakshi is the doorway of discrimination",
    body:
      "The witness notices body, thought, emotion, dream, absence, bliss, and meditation. Because all these are known, none of them is the final knower. This is the beginning of Vedantic clarity.",
  },
  {
    title: "Atman is not a mood, blankness, trance, or belief",
    body:
      "The Self is not manufactured by practice. Practice purifies the instrument so misidentification can soften and recognition can become stable, ethical, humble, and integrated.",
  },
] as const;

export const CONSCIOUSNESS_STATES: ConsciousnessState[] = [
  {
    id: "jagrat",
    title: "Waking State",
    sanskrit: "Jagrat / Vaishvanara",
    aumCorrespondence: "A — the opening sound",
    ordinaryExperience:
      "The outward-facing state where the senses, body, world, work, relationships, duties, and practical identity are active.",
    mandukyaLens:
      "The waking self is called Vaishvanara or Vishva in the Mandukya framework: consciousness identified with gross experience and external objects.",
    practiceInsight:
      "Use waking life as the laboratory of karma yoga. Can awareness remain present while speaking, working, eating, choosing, serving, and meeting difficulty?",
    confusionToAvoid:
      "Do not assume waking is the only real state. Also do not reject waking life as unspiritual; it is where realization must become embodied.",
  },
  {
    id: "svapna",
    title: "Dream State",
    sanskrit: "Svapna / Taijasa",
    aumCorrespondence: "U — the middle sound",
    ordinaryExperience:
      "The inner-imaging state where the mind creates worlds from memory, desire, fear, impression, and subtle symbolism.",
    mandukyaLens:
      "The dream self is called Taijasa: consciousness identified with subtle objects and inner experience rather than external sense contact.",
    practiceInsight:
      "Dream reveals that mind can project an entire world and then become bound by it. This supports inquiry into projection, samskara, and attachment.",
    confusionToAvoid:
      "Do not turn dream signs into spiritual superiority. Dream clarity can help inquiry, but dream fascination can also feed fantasy and bypassing.",
  },
  {
    id: "sushupti",
    title: "Deep Sleep State",
    sanskrit: "Sushupti / Prajna",
    aumCorrespondence: "M — the closing sound",
    ordinaryExperience:
      "The state where waking and dream objects disappear and there is no ordinary subject-object activity, yet one later reports having slept.",
    mandukyaLens:
      "The deep-sleep self is called Prajna: undifferentiated causal absorption where distinctions are unmanifest, but ignorance is not yet destroyed.",
    practiceInsight:
      "Deep sleep points to the fact that peace without objects is possible, but it is not liberation because it lacks clear knowledge while it occurs.",
    confusionToAvoid:
      "Do not mistake blankness, unconsciousness, dull trance, or sleepiness for samadhi or enlightenment.",
  },
  {
    id: "turiya",
    title: "The Fourth",
    sanskrit: "Turiya / Amatra",
    aumCorrespondence: "Silence — beyond A-U-M",
    ordinaryExperience:
      "Not an ordinary experience among other experiences. It is pointed to as the background reality by which waking, dream, and deep sleep are known.",
    mandukyaLens:
      "Turiya is described as beyond outward-knowing, inward-knowing, and undifferentiated knowing; it is the non-dual Self, peaceful, auspicious, and not grasped as an object.",
    practiceInsight:
      "Inquiry turns from chasing states to recognizing the changeless awareness in which all states appear and disappear.",
    confusionToAvoid:
      "Do not market turiya as a peak sensation. If it is possessed, displayed, compared, or performed, it has already been turned into ego-content.",
  },
];

export const AUM_CONSCIOUSNESS_MAP = [
  {
    syllable: "A",
    state: "Jagrat — waking",
    function: "Opens outward into the gross world, speech, action, body, and responsibility.",
  },
  {
    syllable: "U",
    state: "Svapna — dream",
    function: "Moves inward through subtle image, memory, samskara, symbolic mind, and internal projection.",
  },
  {
    syllable: "M",
    state: "Sushupti — deep sleep",
    function: "Closes into causal quiet where objects are unmanifest and duality is not active, but ignorance remains.",
  },
  {
    syllable: "Silence",
    state: "Turiya — the fourth",
    function: "Points beyond the sound and beyond the three states to the measureless ground of awareness.",
  },
] as const;

export const CONSCIOUSNESS_INQUIRIES: ConsciousnessInquiry[] = [
  {
    title: "Waking inquiry",
    prompt: "During ordinary work, who knows the body, speech, thought, reaction, and choice?",
    safeBoundary: "Keep this inquiry gentle. It should increase responsibility, not dissociation from life.",
  },
  {
    title: "Dream inquiry",
    prompt: "When a dream world appears convincing, what does that teach about projection and identification?",
    safeBoundary: "Do not obsess over dream control or symbols. Use dreams for humility and self-understanding.",
  },
  {
    title: "Deep sleep inquiry",
    prompt: "What remains when no object is known, and how do I later know that absence was present?",
    safeBoundary: "Do not cultivate dullness. Sleep is restorative, but spiritual clarity requires wakeful discernment.",
  },
  {
    title: "Turiya inquiry",
    prompt: "Is awareness absent in any state, or are states appearing to awareness?",
    safeBoundary: "Do not force non-dual conclusions. Let inquiry ripen with ethics, meditation, and humility.",
  },
];

export const CONSCIOUSNESS_CONFUSIONS = [
  {
    mistaken: "Turiya is a special trance I must enter.",
    clearer: "Turiya is pointed to as the ground of the three states, not a collectible altered state.",
  },
  {
    mistaken: "Deep sleep proves I am enlightened because there is no ego there.",
    clearer: "Deep sleep is peaceful but ignorant; liberation requires clear recognition, not mere absence of thought.",
  },
  {
    mistaken: "Dream signs, visions, or lucid dreams prove realization.",
    clearer: "They may reveal the mind's subtle layers, but realization is freedom from identification, not more subtle experience.",
  },
  {
    mistaken: "Witnessing means I should detach from duties and people.",
    clearer: "True witnessing allows more dharmic action, less reactivity, and deeper compassion in daily life.",
  },
] as const;

export const CONSCIOUSNESS_SAFE_SEQUENCE = [
  "Stabilize daily life through yama, niyama, food, sleep, and honest conduct.",
  "Practice simple witnessing in waking life without rejecting responsibility.",
  "Study dream and imagination as examples of projection, not as identity performance.",
  "Understand deep sleep as peace without clarity, not as final realization.",
  "Use AUM contemplatively: A, U, M, then silence.",
  "Let sakshi inquiry mature into humility, not superiority.",
  "Allow Vedantic recognition to express as karma yoga, bhakti, service, and ordinary steadiness.",
] as const;

export const CONSCIOUSNESS_PROTECTED_BOUNDARIES = [
  "Do not use sleep deprivation to chase altered states.",
  "Do not mistake dissociation, numbness, or blankness for sakshi or turiya.",
  "Do not make public claims of enlightenment from one non-dual glimpse.",
  "Do not use 'all is consciousness' to avoid ethics, relationships, medical care, or responsibility.",
  "Deep Mandukya inquiry, Gaudapada Karika study, and nididhyasana are best approached with mature guidance or a serious study container.",
] as const;
