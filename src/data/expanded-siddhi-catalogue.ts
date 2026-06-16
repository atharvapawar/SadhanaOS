export type SiddhiPrinciple = {
  title: string;
  body: string;
};

export type SiddhiItem = {
  name: string;
  sanskrit: string;
  category: string;
  traditionalMeaning: string;
  caution: string;
};

export type SiddhiCategory = {
  title: string;
  orientation: string;
  examples: string[];
  safety: string;
};

export type SiddhiDistortion = {
  mistakenView: string;
  clearerView: string;
};

export const SIDDHI_PRINCIPLES: SiddhiPrinciple[] = [
  {
    title: "Doctrine before fascination",
    body:
      "Sadhana OS studies siddhis to understand traditional maps and to prevent delusion, pride, and power-chasing. This wing does not teach how to obtain powers.",
  },
  {
    title: "Liberation is higher than power",
    body:
      "A person may display unusual powers and still remain bound by ego. A liberated person may display no powers at all. Moksha is freedom from misidentification, not special ability.",
  },
  {
    title: "Vairagya protects subtle practice",
    body:
      "If an experience increases the need to prove, dominate, predict, impress, or claim status, it is moving away from yoga. Non-attachment, humility, and service are the correct safeguards.",
  },
  {
    title: "Public education is not initiation",
    body:
      "Traditional siddhi discussions often sit inside samyama, mantra, tantra, or advanced meditative contexts. Sadhana OS keeps these as protected doctrine and caution, not public activation method.",
  },
] as const;

export const MAHA_SIDDHIS: SiddhiItem[] = [
  {
    name: "Anima",
    sanskrit: "Aṇimā",
    category: "Eight Maha Siddhis",
    traditionalMeaning: "The power of becoming minute or subtler than the smallest.",
    caution: "Understand this as traditional siddhi language; do not reduce it to superhero fantasy or body-obsession.",
  },
  {
    name: "Mahima",
    sanskrit: "Mahimā",
    category: "Eight Maha Siddhis",
    traditionalMeaning: "The power of becoming vast, great, or expanded beyond ordinary limitation.",
    caution: "Expansion language can inflate ego; the seeker must distinguish inner vastness from self-importance.",
  },
  {
    name: "Laghima",
    sanskrit: "Laghimā",
    category: "Eight Maha Siddhis",
    traditionalMeaning: "The power of lightness or subtle mobility.",
    caution: "Do not chase levitation claims, display, or physical proof. Stay grounded in practice and discernment.",
  },
  {
    name: "Garima",
    sanskrit: "Garimā",
    category: "Eight Maha Siddhis",
    traditionalMeaning: "The power of heaviness, density, or immovability.",
    caution: "Spiritual gravity is not stubbornness. True steadiness is humble, not rigid.",
  },
  {
    name: "Prapti",
    sanskrit: "Prāpti",
    category: "Eight Maha Siddhis",
    traditionalMeaning: "The power of reaching, obtaining, or accessing what is otherwise beyond ordinary reach.",
    caution: "Do not turn spiritual practice into acquisition. The deepest prapti is the return to the Self, not object-getting.",
  },
  {
    name: "Prakamya",
    sanskrit: "Prākāmya",
    category: "Eight Maha Siddhis",
    traditionalMeaning: "The power of will-fulfillment or unobstructed experience in subtle domains.",
    caution: "Will without surrender becomes control. Yoga asks that desire be purified, not magically amplified.",
  },
  {
    name: "Ishitva",
    sanskrit: "Īśitva / Īśitā",
    category: "Eight Maha Siddhis",
    traditionalMeaning: "Lordship or command over forces of manifestation.",
    caution: "This category is especially prone to domination fantasy. Sadhana OS treats it as doctrine, never an instruction.",
  },
  {
    name: "Vashitva",
    sanskrit: "Vaśitva / Vaśitā",
    category: "Eight Maha Siddhis",
    traditionalMeaning: "Mastery, influence, or control in the traditional siddhi catalogue.",
    caution: "Any wish to control others violates yama. Return to ahimsa, humility, and service.",
  },
] as const;

export const BHAGAVATA_SECONDARY_SIDDHIS: SiddhiItem[] = [
  {
    name: "Freedom from bodily disturbances",
    sanskrit: "Anūrmimattvam",
    category: "Bhagavata Ten Secondary Siddhis",
    traditionalMeaning: "Freedom from hunger, thirst, and other bodily disturbances.",
    caution: "Do not imitate this through extreme fasting, suppression, or body-neglect.",
  },
  {
    name: "Distant hearing",
    sanskrit: "Dūra-śravaṇa",
    category: "Bhagavata Ten Secondary Siddhis",
    traditionalMeaning: "Hearing what is far away.",
    caution: "Do not confuse sensitivity, imagination, or anxiety with siddhi. Stay grounded.",
  },
  {
    name: "Distant seeing",
    sanskrit: "Dūra-darśana",
    category: "Bhagavata Ten Secondary Siddhis",
    traditionalMeaning: "Seeing what is far away.",
    caution: "Avoid prediction performance, fear-making, or claiming certainty over others' lives.",
  },
  {
    name: "Moving at the speed of mind",
    sanskrit: "Mano-java",
    category: "Bhagavata Ten Secondary Siddhis",
    traditionalMeaning: "Moving with the speed or subtle quickness of mind.",
    caution: "Study as traditional metaphysics; do not turn it into unsafe body or travel experiments.",
  },
  {
    name: "Assuming desired forms",
    sanskrit: "Kāma-rūpa",
    category: "Bhagavata Ten Secondary Siddhis",
    traditionalMeaning: "Taking on a form according to will.",
    caution: "Do not confuse visualization, dream states, or identity fantasy with realization.",
  },
  {
    name: "Entering another body",
    sanskrit: "Para-kāya-praveśa",
    category: "Bhagavata Ten Secondary Siddhis",
    traditionalMeaning: "Entering another body in traditional siddhi doctrine.",
    caution: "This is doctrine only. Any attempt at control, possession, or psychic intrusion is outside Sadhana OS and violates ethics.",
  },
  {
    name: "Dying at will",
    sanskrit: "Sva-chanda-mṛtyu",
    category: "Bhagavata Ten Secondary Siddhis",
    traditionalMeaning: "Leaving the body at will in traditional accounts.",
    caution: "Do not romanticize death or self-harm. This is protected doctrine and never instruction.",
  },
  {
    name: "Witnessing celestial realms",
    sanskrit: "Deva-krīḍā darśana",
    category: "Bhagavata Ten Secondary Siddhis",
    traditionalMeaning: "Witnessing celestial or subtle-domain events.",
    caution: "Visions are not liberation. If visions destabilize life, ground and seek support.",
  },
  {
    name: "Perfect determination",
    sanskrit: "Yathā-saṅkalpa-saṁsiddhi",
    category: "Bhagavata Ten Secondary Siddhis",
    traditionalMeaning: "One's determination becoming perfectly fulfilled.",
    caution: "Spiritual will must be purified by dharma; otherwise it becomes egoic manifestation fantasy.",
  },
  {
    name: "Unimpeded command",
    sanskrit: "Ājñā apratihatā gatiḥ",
    category: "Bhagavata Ten Secondary Siddhis",
    traditionalMeaning: "Orders or commands becoming unobstructed.",
    caution: "Command over others is ethically dangerous. True mastery expresses as self-mastery and service.",
  },
] as const;

export const BHAGAVATA_ADDITIONAL_PERFECTIONS: SiddhiItem[] = [
  {
    name: "Knowledge of time",
    sanskrit: "Trikāla-jñāna",
    category: "Five Additional Perfections",
    traditionalMeaning: "Knowledge of past, present, and future.",
    caution: "Do not make predictions for identity, fear, control, or profit. Sadhana OS gives no destiny claims.",
  },
  {
    name: "Tolerance of dualities",
    sanskrit: "Dvandva-titikṣā",
    category: "Five Additional Perfections",
    traditionalMeaning: "Endurance of heat, cold, and opposing conditions.",
    caution: "Do not imitate this by self-harm, exposure, or extreme austerity.",
  },
  {
    name: "Knowing others' minds",
    sanskrit: "Para-citta-jñāna",
    category: "Five Additional Perfections",
    traditionalMeaning: "Knowledge of the minds of others.",
    caution: "Respect privacy. Do not assume, manipulate, diagnose, or claim authority over another's inner life.",
  },
  {
    name: "Checking harmful influences",
    sanskrit: "Stambhana of elements or poisons",
    category: "Five Additional Perfections",
    traditionalMeaning: "Stopping or checking the influence of fire, sun, water, poison, and similar forces.",
    caution: "Never test danger. Do not replace medical care, emergency care, or physical safety with spiritual claims.",
  },
  {
    name: "Unconquerability",
    sanskrit: "Aparājaya",
    category: "Five Additional Perfections",
    traditionalMeaning: "Remaining unconquered by others.",
    caution: "True invincibility is not aggression; it is freedom from inner enslavement to fear, pride, and grasping.",
  },
] as const;

export const PATANJALI_VIBHUTI_THEMES: SiddhiCategory[] = [
  {
    title: "Samyama as the context",
    orientation:
      "Patanjali places vibhutis in the context of dharana, dhyana, and samadhi combined as samyama. Sadhana OS does not provide samyama methods for powers.",
    examples: ["knowledge by concentration", "subtle perception", "inner mastery", "direct insight into objects"],
    safety: "Study the map; do not aim practice at powers.",
  },
  {
    title: "Knowledge siddhis",
    orientation:
      "Classical lists include knowledge of past/future, previous births, hidden things, body processes, and inner patterns.",
    examples: ["past/future knowledge", "previous birth knowledge", "knowledge of another mind", "knowledge of body structure"],
    safety: "Knowledge without humility becomes intrusion, fantasy, or superiority.",
  },
  {
    title: "Sense and subtle-body siddhis",
    orientation:
      "Some vibhutis are expressed through refined senses, hearing, sight, lightness, strength, or elemental relation.",
    examples: ["divine hearing", "subtle sight", "lightness", "strength", "elemental relation"],
    safety: "Do not perform tests, demonstrations, or dangerous experiments.",
  },
  {
    title: "Warning inside the tradition",
    orientation:
      "The tradition itself repeatedly warns that powers are obstacles when they strengthen outward fascination and identity.",
    examples: ["pride", "display", "control", "teacher-abuse", "spiritual bypassing"],
    safety: "Return to vairagya, viveka, yama, bhakti, and karma yoga.",
  },
] as const;

export const SIXTY_FOUR_CATALOGUE_CATEGORIES: SiddhiCategory[] = [
  {
    title: "Body and elemental categories",
    orientation: "These include traditional themes of lightness, heaviness, endurance, heat/cold relation, and subtle body mastery.",
    examples: ["lightness", "heaviness", "endurance", "subtle form", "elemental relation"],
    safety: "No body testing, exposure, fasting, or forceful practice.",
  },
  {
    title: "Sense and perception categories",
    orientation: "These include far-seeing, far-hearing, inner light, inner sound, clairvoyance-like themes, and subtle perception.",
    examples: ["distant seeing", "distant hearing", "subtle sound", "inner light", "hidden-object knowledge"],
    safety: "Do not treat perception as infallible truth.",
  },
  {
    title: "Mind and knowledge categories",
    orientation: "These include thought-reading, memory of prior births, future knowledge, intuitive knowing, and understanding hidden patterns.",
    examples: ["mind knowledge", "past-life memory", "future knowledge", "intuitive insight", "samskara reading"],
    safety: "Do not diagnose, predict, or control others.",
  },
  {
    title: "Movement and space categories",
    orientation: "These include speed of mind, subtle travel, entering realms, sky/space movement, or unusual mobility in traditional accounts.",
    examples: ["speed of mind", "subtle travel", "realm perception", "space movement", "body transfer doctrine"],
    safety: "Treat as doctrine and symbolism unless personally guided by a qualified lineage teacher.",
  },
  {
    title: "Will, command, and protection categories",
    orientation: "These include fulfilled determination, command, protection from harm, and unconquerability themes.",
    examples: ["determination", "command", "protection", "invulnerability", "obstacle removal"],
    safety: "Power without ethics becomes abuse. Yama is non-negotiable.",
  },
  {
    title: "Devotional and liberation-oriented categories",
    orientation: "Some lineages treat the highest perfection as devotion, surrender, wisdom, divine remembrance, and freedom rather than power-display.",
    examples: ["bhakti", "surrender", "wisdom", "non-attachment", "moksha orientation"],
    safety: "This is the preferred Sadhana OS reading: powers bow to liberation and service.",
  },
] as const;

export const SIDDHI_DISTORTIONS: SiddhiDistortion[] = [
  {
    mistakenView: "If I get powers, I am enlightened.",
    clearerView: "Siddhi and liberation are not the same. Enlightenment is freedom from identification, not power-display.",
  },
  {
    mistakenView: "Unusual sensations mean I have siddhis.",
    clearerView: "Many sensations arise from nervous-system, breath, emotional, or meditative changes. Discern before claiming anything.",
  },
  {
    mistakenView: "A teacher who shows powers must be realized.",
    clearerView: "Display can coexist with ego, manipulation, or abuse. Guru discernment matters more than spectacle.",
  },
  {
    mistakenView: "I should practice techniques to gain siddhis quickly.",
    clearerView: "Sadhana OS does not support power-seeking practice. Return to ethics, readiness, meditation, devotion, and service.",
  },
  {
    mistakenView: "64 siddhis is one fixed universal list.",
    clearerView: "Different traditions classify siddhis differently. The 64 model is treated here as a comparative catalogue, not a single universal canon.",
  },
] as const;

export const SIDDHI_PROTECTED_BOUNDARIES = [
  "No samyama instructions aimed at powers.",
  "No mantra formulas for siddhi attainment.",
  "No kundalini, chakra, mudra, bandha, or kriya activation methods for powers.",
  "No prediction, diagnosis, destiny-reading, or psychic authority claims.",
  "No techniques for controlling, influencing, or entering the mind/body of others.",
  "No death-at-will, body-exit, poison/fire resistance, or danger-testing instruction.",
  "No guru marketing based on miracles, secrecy, sexual pressure, money pressure, or fear.",
  "No claim that unusual experiences equal enlightenment.",
] as const;

export const SIDDHI_INTEGRATION_PROTOCOL = [
  "Name the fascination honestly without shame.",
  "Return to yama, especially ahimsa, satya, brahmacharya, and aparigraha.",
  "Strengthen bhakti: let power bow to love, gratitude, and surrender.",
  "Re-enter daily duties through karma yoga and service.",
  "If experiences are intense, destabilizing, or identity-forming, reduce intensity and seek qualified guidance.",
  "Study siddhi doctrine as a mirror for ego, not as an agenda for practice.",
] as const;
