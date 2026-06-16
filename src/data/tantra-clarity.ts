export type TantraClarityPillar = {
  id: string;
  title: string;
  sanskrit: string;
  essence: string;
  clarification: string;
  distortion: string;
  safeIntegration: string[];
};

export type TantraBoundary = {
  id: string;
  title: string;
  lane: "Open Study" | "Teacher-Guided" | "Do-Not-DIY";
  whyProtected: string;
  safeAlternative: string[];
};

export type TantraConfusion = {
  mistakenView: string;
  clearerView: string;
};

export const TANTRA_CLARITY_PRINCIPLES = [
  {
    title: "Tantra means method, system, and sacred technology — not sensationalism",
    body:
      "The root sense of tantra includes weaving, extension, framework, doctrine, and method. In Sadhana OS it is treated as a disciplined sacred technology that interweaves body, mantra, yantra, ritual, subtle-body knowledge, deity contemplation, and liberation-orientation — not as a shortcut or aesthetic label.",
  },
  {
    title: "Tantra requires purification before power",
    body:
      "Without yama, niyama, ahara, brahmacharya, guru discernment, and mental steadiness, tantric language can amplify fantasy, desire, superiority, and boundary confusion. Real tantra begins with sanctity and responsibility, not thrill-seeking.",
  },
  {
    title: "Mantra, yantra, mudra, nyasa, deity, and ritual are interconnected systems",
    body:
      "A mantra is not just sound, a yantra is not just art, and nyasa is not casual body-touching. In tantric contexts these are often parts of a lineage-specific ritual ecology requiring initiation, precision, ethics, and guidance.",
  },
  {
    title: "Public education can explain the map without giving protected operations",
    body:
      "This wing explains concepts and boundaries so the seeker does not become confused by distorted tantra online. It does not provide initiated mantras, ritual sequences, sexualized practices, deity activation, nyasa instructions, or occult experimentation.",
  },
] as const;

export const TANTRA_CLARITY_PILLARS: TantraClarityPillar[] = [
  {
    id: "tantra",
    title: "Tantra",
    sanskrit: "Sacred Method / Woven System",
    essence: "A disciplined framework of practice, doctrine, ritual, mantra, subtle-body knowledge, and liberation-orientation.",
    clarification:
      "Tantra is best understood as a method-system that weaves consciousness, energy, body, sound, form, devotion, ritual, and recognition into one path. It is not one single tradition; it is a family of Hindu, Buddhist, and related esoteric streams with different lineages and rules.",
    distortion:
      "Reduced to sexuality, rebellion, occult power, social-media mystique, aesthetic branding, or anything-goes spirituality.",
    safeIntegration: [
      "Study tantra as a knowledge domain after ethics and teacher discernment.",
      "Respect that different traditions use different deity, mantra, ritual, and initiation structures.",
      "Let tantra increase sanctity of body, speech, space, and action — not self-importance.",
    ],
  },
  {
    id: "mantra",
    title: "Mantra",
    sanskrit: "Sacred Sound Current",
    essence: "Sound-form used for remembrance, purification, concentration, devotion, and in some lineages, deity connection.",
    clarification:
      "In open practice, mantra can be a gentle remembrance such as Om, So’ham, or a devotional name. In tantric practice, mantra may be lineage-specific and connected with diksha, nyasa, visualization, deity, and ritual sequence.",
    distortion:
      "Treating every mantra as a casual tool for power, attraction, control, or guaranteed manifestation.",
    safeIntegration: [
      "Use open mantras gently and respectfully.",
      "Do not publish or invent secret initiated mantra procedures.",
      "Let mantra sanctify prana and speech rather than inflate identity.",
    ],
  },
  {
    id: "yantra",
    title: "Yantra",
    sanskrit: "Sacred Diagram / Instrument",
    essence: "A geometric sacred form used for focus, contemplation, worship, and subtle symbolic alignment.",
    clarification:
      "Yantra is not random spiritual decoration. In many traditions it is a visual body of mantra and deity principle. Public practice can respectfully contemplate form, symmetry, center, and sacred order without claiming ritual activation.",
    distortion:
      "Using yantras as guaranteed wealth/love/control devices, talismans without understanding, or aesthetic props divorced from reverence.",
    safeIntegration: [
      "Use yantra as contemplative geometry and symbolic focus.",
      "Do not claim activation or ritual power without lineage context.",
      "Let sacred form return the mind to center and humility.",
    ],
  },
  {
    id: "kriya",
    title: "Kriya",
    sanskrit: "Purifying Action / Inner Operation",
    essence: "A structured action that may purify body, breath, prana, attention, or subtle channels depending on tradition.",
    clarification:
      "Some kriyas are simple cleansing or meditative actions; formal inner kriya can be an initiated sequence involving breath, mantra, bandha, mudra, visualization, and subtle-body orientation. These are not interchangeable.",
    distortion:
      "Copying advanced kriya fragments from videos or combining breath, locks, and visualization without preparation.",
    safeIntegration: [
      "Keep public kriya simple, gentle, and non-forceful.",
      "Treat formal kriya as teacher-guided.",
      "Never combine advanced breath, locks, and energy visualization from curiosity.",
    ],
  },
  {
    id: "diksha",
    title: "Diksha",
    sanskrit: "Initiation / Transmission Context",
    essence: "A formal entry into a lineage, mantra, deity, or practice stream under qualified guidance.",
    clarification:
      "Diksha is not a certificate or online excitement event. Its purpose is to place the practitioner inside a sacred container of instruction, protection, responsibility, and transmission.",
    distortion:
      "Using initiation language to control students, extract money, sexualize access, or claim unquestionable authority.",
    safeIntegration: [
      "Use guru discernment before initiation.",
      "Respect boundaries and consent.",
      "Authentic initiation should increase humility, steadiness, and dharma.",
    ],
  },
  {
    id: "shakti",
    title: "Shakti",
    sanskrit: "Conscious Power / Divine Energy",
    essence: "The dynamic power of consciousness, creation, manifestation, and transformation.",
    clarification:
      "Shakti is not merely sensation or excitement. In non-dual and tantric streams, Shakti is the living dynamism of consciousness itself. Energy experiences are not automatically mature Shakti realization.",
    distortion:
      "Calling every emotional high, sexual charge, tremor, or altered state ‘kundalini’ or ‘Shakti awakening.’",
    safeIntegration: [
      "Honor energy through ethics, grounding, devotion, and service.",
      "Do not chase dramatic activation.",
      "Let Shakti language deepen reverence for life rather than identity inflation.",
    ],
  },
];

export const TANTRA_CONFUSIONS: TantraConfusion[] = [
  {
    mistakenView: "Tantra means sex or indulgence.",
    clearerView: "Some tantric streams contain sexual ritual, but tantra as a whole is much wider: mantra, yantra, deity, subtle body, ritual, meditation, recognition, and liberation.",
  },
  {
    mistakenView: "Tantra means breaking rules to become free.",
    clearerView: "Authentic transgressive methods, where they exist, are highly protected and contextual. For most seekers, rule-breaking is just ego using sacred language.",
  },
  {
    mistakenView: "Yantras and mantras work automatically if copied correctly.",
    clearerView: "Sacred technologies are embedded in intention, purity, lineage, devotion, pronunciation, visualization, and ritual context. Public use should remain reverent and simple.",
  },
  {
    mistakenView: "A powerful teacher can ignore ethical boundaries.",
    clearerView: "Power without ethics is exactly the danger. Authentic guidance increases clarity, consent, responsibility, humility, and groundedness.",
  },
  {
    mistakenView: "Kundalini sensations prove attainment.",
    clearerView: "Sensations may be physical, nervous-system, emotional, pranic, or symbolic. They require grounding and discernment, not automatic spiritual claims.",
  },
  {
    mistakenView: "Tantra is a shortcut around yama, niyama, and lifestyle purification.",
    clearerView: "Tantra without purification can amplify the very bondage it claims to transcend. The vessel must become worthy of the method.",
  },
];

export const TANTRA_BOUNDARIES: TantraBoundary[] = [
  {
    id: "secret-mantras",
    title: "Initiated or secret mantras",
    lane: "Teacher-Guided",
    whyProtected: "Specific mantras can be bound to deity, nyasa, visualization, vow, pronunciation, and lineage safeguards.",
    safeAlternative: ["open mantra", "simple japa", "devotional name remembrance", "silent So’ham awareness"],
  },
  {
    id: "nyasa",
    title: "Nyasa and deity-body installation",
    lane: "Do-Not-DIY",
    whyProtected: "Nyasa belongs to precise ritual contexts and can blur imagination, identity, and subtle-body symbolism when self-invented.",
    safeAlternative: ["body gratitude", "ethical body care", "gentle breath awareness", "non-ritual heart remembrance"],
  },
  {
    id: "sexualized-ritual",
    title: "Sexualized or antinomian ritual",
    lane: "Do-Not-DIY",
    whyProtected: "These areas are historically complex and easily abused. Public instruction creates risk of exploitation, coercion, and self-deception.",
    safeAlternative: ["brahmacharya", "clear consent ethics", "relationship dharma", "guru-discernment red flags"],
  },
  {
    id: "deity-sadhana",
    title: "Formal deity sadhana and ritual activation",
    lane: "Teacher-Guided",
    whyProtected: "Formal deity practice can involve mantra, yantra, mudra, visualization, offerings, vows, and lineage-specific rules.",
    safeAlternative: ["simple prayer", "respectful puja", "non-sectarian devotion", "study of symbolism"],
  },
  {
    id: "kundalini-methods",
    title: "Kundalini, chakra activation, and shakti chalana",
    lane: "Do-Not-DIY",
    whyProtected: "Forceful energy movement can destabilize sleep, mood, identity, sexuality, and ordinary functioning.",
    safeAlternative: ["daily sadhana", "readiness check", "grounding", "gentle mantra", "teacher-guided assessment"],
  },
  {
    id: "occult-control",
    title: "Abhichara, control, harm, or power-seeking rituals",
    lane: "Do-Not-DIY",
    whyProtected: "Using sacred methods for manipulation strengthens ego, fear, and karmic entanglement while violating the Sadhana OS safety scope.",
    safeAlternative: ["ahimsa", "prayer for clarity", "boundary-setting", "ethical action", "karma yoga"],
  },
];

export const TANTRA_SAFE_SEQUENCE = [
  "Right View — know tantra as sacred method, not thrill",
  "Yama and Niyama — protect the method with character",
  "Ahara, Nidra, Brahmacharya — stabilize the vessel",
  "Guru Discernment — test the container before transmission",
  "Mantra Respect — begin with open remembrance, not secret formulas",
  "Yantra Contemplation — see sacred order without activation claims",
  "Daily Sadhana — keep ordinary rhythm stable",
  "Readiness Review — ask what is actually appropriate now",
  "Teacher-Guided Door — leave protected methods to qualified guidance",
  "Integration — let sanctity appear as speech, work, service, and humility",
];

export const TANTRA_RED_FLAGS = [
  "A teacher uses secrecy to avoid accountability.",
  "A teaching sexualizes spiritual authority or pressures boundaries.",
  "A ritual promises guaranteed wealth, control, revenge, attraction, or siddhi.",
  "The practice asks you to hide distress, doubt, or harm from trusted people.",
  "You feel more special, superior, secretive, or unstable after the teaching.",
  "The path dismisses medical care, sleep, food, ethics, or ordinary responsibility.",
];
