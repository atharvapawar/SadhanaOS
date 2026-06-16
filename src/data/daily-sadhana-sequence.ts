export type DailySadhanaSafety = "Beginner-Safe" | "Steady Practice" | "Teacher-Guided" | "Do-Not-DIY" | "Integration";

export type DailySadhanaPhase = {
  id: string;
  num: number;
  title: string;
  sanskrit: string;
  safety: DailySadhanaSafety;
  duration: string;
  essence: string;
  practice: string;
  purpose: string;
  upgradePath: string;
  boundary: string;
  riverLinks: string[];
};

export type DailySadhanaPrinciple = {
  title: string;
  body: string;
};

export const DAILY_SADHANA_PRINCIPLES: DailySadhanaPrinciple[] = [
  {
    title: "The map is not the session",
    body: "The 18-stage Yogic River is the learning architecture. Daily sadhana is the practical current that touches the right layers in a safe order.",
  },
  {
    title: "Begin with orientation, not technique",
    body: "Sankalpa, prayer, yama, and niyama prevent practice from becoming ego-training, power-seeking, or nervous-system stimulation.",
  },
  {
    title: "Settle before subtlety",
    body: "Cleansing, sukshma movement, asana, and shavasana prepare the body-prana field before pranayama, mantra, and meditation.",
  },
  {
    title: "Close by integrating",
    body: "The practice is not complete until it enters speech, food, work, relationship, service, humility, and remembrance through the day.",
  },
];

export const DAILY_SADHANA_PHASES: DailySadhanaPhase[] = [
  {
    id: "remembrance",
    num: 1,
    title: "Remembrance of the Aim",
    sanskrit: "Smriti of Moksha-Dharma",
    safety: "Beginner-Safe",
    duration: "1–3 min",
    essence: "Begin by remembering why you practice.",
    practice: "Sit quietly, soften the face and belly, and inwardly remember: this practice is for clarity, purification, humility, and living awareness.",
    purpose: "This prevents the whole session from being hijacked by ambition, performance, or fascination with experiences.",
    upgradePath: "Over time, this becomes effortless inner orientation before action, speech, and decision-making.",
    boundary: "Do not begin practice from agitation, competition, revenge, or siddhi-chasing. Pause until the motive becomes cleaner.",
    riverLinks: ["Right View", "Sacred Integration", "Sahaja Karma Yoga"],
  },
  {
    id: "sankalpa-prayer",
    num: 2,
    title: "Sankalpa and Prayer",
    sanskrit: "Sankalpa / Prarthana",
    safety: "Beginner-Safe",
    duration: "2–5 min",
    essence: "Intention becomes sacred when it is offered, not possessed.",
    practice: "Use one simple sankalpa: ‘May this practice purify body, prana, mind, and action.’ Add prayer, gratitude, or devotion according to your tradition.",
    purpose: "Sankalpa organizes the mind; prayer softens the ego; gratitude makes the session sattvic before technique begins.",
    upgradePath: "Later, sankalpa becomes a subtle command for the whole day: speak truthfully, eat cleanly, serve, and remember the Divine/Self.",
    boundary: "Do not use sankalpa as manifestation greed, control over others, or a spiritualized wish-list.",
    riverLinks: ["Niyama", "Mantra", "Sacred Practice"],
  },
  {
    id: "yama-niyama",
    num: 3,
    title: "Yama–Niyama Reflection",
    sanskrit: "Ethical Purification / Sacred Alignment",
    safety: "Beginner-Safe",
    duration: "3–7 min",
    essence: "Ethics are the first energy practice.",
    practice: "Choose one yama or niyama for the day. Ask: where can ahimsa, satya, tapas, svadhyaya, or surrender become practical today?",
    purpose: "Without yama-niyama, stronger practice may strengthen the same ego-patterns that yoga is meant to purify.",
    upgradePath: "Rotate the ten principles weekly and journal one concrete action for each.",
    boundary: "Avoid shame, perfectionism, or moral superiority. Ethical refinement should make you humbler and steadier.",
    riverLinks: ["Yama", "Niyama", "Karma Map"],
  },
  {
    id: "simple-cleansing",
    num: 4,
    title: "Simple Cleansing and Grounding",
    sanskrit: "Mridu Shodhana",
    safety: "Beginner-Safe",
    duration: "3–10 min",
    essence: "Clean the outer gateways gently before practice.",
    practice: "Use simple hygiene: wash face/hands, tongue cleaning, water, nasal hygiene only if trained, and a few moments of grounded standing.",
    purpose: "This marks the transition from ordinary activity into sacred practice without making cleansing extreme.",
    upgradePath: "A steady practitioner may add simple, trained kriya with moderation and seasonal intelligence.",
    boundary: "Strong shatkarma, dhauti, basti, nauli, intense kapalabhati, or cleansing obsession remain teacher-guided or do-not-DIY.",
    riverLinks: ["Lifestyle Foundation", "Shatkarma", "Do-Not-Do Safety"],
  },
  {
    id: "sukshma-vyayama",
    num: 5,
    title: "Sukshma Vyayama",
    sanskrit: "Subtle Joint Preparation",
    safety: "Beginner-Safe",
    duration: "5–12 min",
    essence: "Wake the body without shocking it.",
    practice: "Gentle neck, shoulder, wrist, spine, hip, knee, ankle, and breath-coordinated movements. Keep it smooth and non-competitive.",
    purpose: "It prepares joints, fascia, circulation, and attention so asana becomes meditative rather than mechanical.",
    upgradePath: "Later, link movement with mantra, breath awareness, and subtle pranic observation.",
    boundary: "No aggressive stretching, ballistic movement, or pain-based discipline.",
    riverLinks: ["Asana", "Human Architecture", "Prana Vidya"],
  },
  {
    id: "asana-shavasana",
    num: 6,
    title: "Asana and Shavasana",
    sanskrit: "Sthira Sharira → Vishranti",
    safety: "Steady Practice",
    duration: "15–40 min",
    essence: "Make the body steady, then let the nervous system absorb the work.",
    practice: "Use a balanced sequence: standing stability, seated grounding, mild forward fold, gentle twist, optional gentle backbend, then shavasana.",
    purpose: "Asana removes restlessness; shavasana prevents carrying muscular or nervous tension into breathwork.",
    upgradePath: "Asana matures when posture becomes a temple for breath, mantra, and inwardness.",
    boundary: "Do not skip shavasana before pranayama. Avoid inversions, deep backbends, and intense holds unless suitable and trained.",
    riverLinks: ["Asana", "Shavasana", "Practice Safety"],
  },
  {
    id: "breath-pranayama",
    num: 7,
    title: "Natural Breath and Foundational Pranayama",
    sanskrit: "Sahaja Shvasa → Mridu Pranayama",
    safety: "Beginner-Safe",
    duration: "8–18 min",
    essence: "Observe, smooth, then gently harmonize.",
    practice: "Start with natural breath awareness, then gentle nadi shodhana or longer-exhale breathing. Bhramari or soft ujjayi may be used if it leaves you calm.",
    purpose: "This harmonizes prana without forcing retention, ratio, or dramatic energy movement.",
    upgradePath: "Progress is measured by softness, clarity, and stability — not by breath length or intensity.",
    boundary: "No forced kumbhaka, bhastrika, aggressive kapalabhati, or advanced ratios as public daily practice.",
    riverLinks: ["Pranayama", "Prana Vidya", "Nadi Shodhana"],
  },
  {
    id: "gentle-mudra-mantra",
    num: 8,
    title: "Gentle Mudra and Mantra",
    sanskrit: "Jnana Mudra / Soham / Om Smarana",
    safety: "Beginner-Safe",
    duration: "5–15 min",
    essence: "Seal the body softly and sanctify the current with sound.",
    practice: "Use chin, jnana, anjali, or heart-oriented mudra. Add simple mantra, Soham awareness, or silent sacred remembrance.",
    purpose: "Mudra gives the body-prana field a sacred posture; mantra prevents subtle practice from becoming dry technique or egoic power-seeking.",
    upgradePath: "With maturity, mantra becomes continuous inner current that supports pratyahara and dhyana.",
    boundary: "No secret bija, deity-specific ritual, khechari, vajroli, mahamudra, or bandha-mudra-kumbhaka combinations from written instruction.",
    riverLinks: ["Mudra", "Mantra", "Sacred Practice"],
  },
  {
    id: "pratyahara-dharana",
    num: 9,
    title: "Pratyahara and Dharana",
    sanskrit: "Return of the Senses / One-Pointed Holding",
    safety: "Steady Practice",
    duration: "8–20 min",
    essence: "Let the senses return inward, then hold one point gently.",
    practice: "Reduce reaction to sounds and sensations, then rest attention on breath, mantra, heart, nostrils, or witness-awareness.",
    purpose: "This bridges outer practice and meditation: attention stops scattering and learns sacred steadiness.",
    upgradePath: "Dharana matures when holding becomes less effortful and more continuous.",
    boundary: "Do not strain eyes, force ajna focus, chase inner light, or use concentration to suppress emotion.",
    riverLinks: ["Pratyahara", "Dharana", "Spiritual Experiences Map"],
  },
  {
    id: "dhyana",
    num: 10,
    title: "Dhyana",
    sanskrit: "Unbroken Meditation",
    safety: "Steady Practice",
    duration: "10–30 min",
    essence: "Holding becomes flow.",
    practice: "Let breath, mantra, or witnessing become continuous without tightening. Return gently whenever the mind wanders.",
    purpose: "Dhyana transforms practice from effortful attention into a living current of awareness.",
    upgradePath: "Over time, meditation becomes less like a session and more like the natural background of life.",
    boundary: "Do not chase bliss, void, visions, inner sound, or identity as an ‘advanced meditator.’",
    riverLinks: ["Dhyana", "Samadhi", "Experience Map"],
  },
  {
    id: "closing-grounding",
    num: 11,
    title: "Closing, Grounding, and Gratitude",
    sanskrit: "Samapana / Kritajnata",
    safety: "Beginner-Safe",
    duration: "3–8 min",
    essence: "Come back cleanly before entering the world.",
    practice: "Rub palms, open eyes slowly, feel the body, bow inwardly, offer gratitude, and set one practical dharmic action for the day.",
    purpose: "Closing prevents abrupt re-entry, dissociation, or using meditation as escape from responsibility.",
    upgradePath: "The close becomes a bridge: stillness enters action instead of staying on the mat.",
    boundary: "Do not jump directly into phone, arguments, heavy work, or stimulation after deep practice.",
    riverLinks: ["Sacred Integration", "Karma Yoga", "Bhakti"],
  },
  {
    id: "living-integration",
    num: 12,
    title: "Karma Yoga, Bhakti, and Sattvic Living",
    sanskrit: "Sahaja Karma Yoga",
    safety: "Integration",
    duration: "All day",
    essence: "The real test is how awareness moves through ordinary life.",
    practice: "Eat simply, speak truthfully, serve where possible, work without fruit-obsession, remember the Divine/Self, and repair mistakes quickly.",
    purpose: "The practice matures when it expresses as conduct, compassion, responsibility, humility, and non-clinging action.",
    upgradePath: "This becomes living awareness: not a mood, but a way of walking, speaking, working, and serving.",
    boundary: "Do not use spirituality to avoid duty, emotions, livelihood, family responsibilities, or necessary medical/mental-health support.",
    riverLinks: ["Stage 17", "Stage 18", "Bhagavad Gita Integration"],
  },
];

export const DAILY_SADHANA_TEMPLATES = [
  {
    title: "30-minute stable day",
    body: "Remembrance 2m → yama/niyama 3m → sukshma/asana 10m → shavasana 3m → breath/mantra 7m → meditation 5m.",
  },
  {
    title: "60-minute serious day",
    body: "Sankalpa 5m → cleansing/sukshma 10m → asana 20m → shavasana 5m → nadi shodhana/bhramari 10m → mantra/dhyana 10m.",
  },
  {
    title: "Low-energy recovery day",
    body: "Prayer 2m → gentle movement 5m → supported rest 10m → natural breath 5m → gratitude and simple karma yoga. No intensity.",
  },
  {
    title: "Study-heavy day",
    body: "Short practice 20–30m, then one scripture/source paragraph, one journal reflection, and one concrete dharmic action.",
  },
];

export const DAILY_SADHANA_BOUNDARIES = [
  "No forced kumbhaka, ratio escalation, or breath-holding performance.",
  "No strong bandha, mahamudra, khechari, vajroli, shakti chalana, or formal kriya from written instruction.",
  "No intense practice when sleep-deprived, panicked, dissociated, sick, or emotionally unstable.",
  "No skipping ethics, food, sleep, and grounding while adding advanced techniques.",
  "No treating visions, bliss, heat, shaking, or inner sounds as proof of realization.",
  "No abandoning medical or mental-health care because of spiritual practice.",
];
