export type PranaVidyaSafety = "Beginner-Safe" | "Steady Practice" | "Teacher-Guided" | "Do-Not-DIY" | "Doctrine + Caution";

export type PranaVidyaPhase = {
  id: string;
  num: number;
  title: string;
  sanskrit: string;
  safety: PranaVidyaSafety;
  essence: string;
  purpose: string;
  safeUnderstanding: string;
  deepKnowledge: string;
  protectedBoundary: string;
  linksTo: string[];
};

export type PranaVidyaPrinciple = {
  title: string;
  body: string;
};

export const PRANA_VIDYA_FORMULA: PranaVidyaPrinciple[] = [
  {
    title: "Pranayama harmonizes prana",
    body: "Breath is the visible handle. Prana is the subtler current. The first aim is smoothness, balance, and steadiness — not intensity or long retention.",
  },
  {
    title: "Bandha contains and directs prana",
    body: "Bandha is not mere muscular squeezing. It acts as a pranic valve only after breath and posture are sufficiently stable.",
  },
  {
    title: "Mudra seals and spiritualizes prana",
    body: "Mudra turns scattered body-breath-mind energy into a sacred circuit. Simple mudras support meditation; advanced mudras remain protected.",
  },
  {
    title: "Mantra sanctifies prana",
    body: "Mantra protects subtle practice from egoic power-seeking by aligning prana with devotion, humility, and sacred remembrance.",
  },
  {
    title: "Meditation absorbs prana-mind",
    body: "Pratyahara withdraws the current, dharana concentrates it, dhyana makes it unbroken, and samadhi dissolves the separate knower.",
  },
];

export const PRANA_VIDYA_PHASES: PranaVidyaPhase[] = [
  {
    id: "right-view",
    num: 1,
    title: "Right View Before Energy",
    sanskrit: "Samyak Darshana",
    safety: "Beginner-Safe",
    essence: "Know the aim before touching the current.",
    purpose: "Prana Vidya begins with orientation because subtle energy amplifies whatever motive is already present.",
    safeUnderstanding: "The seeker studies why prana is refined: steadiness, inwardness, humility, and liberation — not powers, sensations, or identity.",
    deepKnowledge: "In the yogic map, prana and chitta move together. If motivation is impure, stronger prana strengthens the same old ego-patterns.",
    protectedBoundary: "No energy practice should be used to chase visions, superiority, kundalini display, siddhis, or dramatic altered states.",
    linksTo: ["Stage 1", "Stage 2", "Siddhi Map", "Guru Discernment"],
  },
  {
    id: "ethics-lifestyle",
    num: 2,
    title: "Ethics, Lifestyle, and Energy Conservation",
    sanskrit: "Yama, Niyama, Ahara, Nidra, Brahmacharya",
    safety: "Beginner-Safe",
    essence: "The vessel must stop leaking before prana is refined.",
    purpose: "Yama, niyama, food, sleep, and brahmacharya stabilize the human instrument so pranayama does not become agitation.",
    safeUnderstanding: "Clean speech, honest action, adequate sleep, simple food, and moderate sensory life are already pranic practices.",
    deepKnowledge: "Brahmacharya is not repression; it is intelligent conservation and right use of life-force across thought, speech, sexuality, ambition, and attention.",
    protectedBoundary: "No extreme fasting, forced celibacy, shame-based discipline, or lifestyle purity obsession. Stability is the aim, not self-punishment.",
    linksTo: ["Yama", "Niyama", "Lifestyle Foundation", "Sacred Practice"],
  },
  {
    id: "shodhana-asana",
    num: 3,
    title: "Purification, Body Preparation, and Shavasana",
    sanskrit: "Shodhana → Asana → Shavasana",
    safety: "Steady Practice",
    essence: "Clean the channel, steady the body, then settle the nervous system.",
    purpose: "Shodhana and asana prepare the body-prana field before formal breath refinement begins.",
    safeUnderstanding: "Simple hygiene, sukshma vyayama, stable asana, and shavasana are the safest bridge into pranic work.",
    deepKnowledge: "Traditional hatha systems place purification and bodily steadiness before subtler work because prana follows the condition of the vessel.",
    protectedBoundary: "Strong shatkarma, nauli, dhauti, basti, intense kapalabhati, and extreme cleansing remain teacher-guided or do-not-DIY.",
    linksTo: ["Shatkarma", "Asana", "Practice", "Do-Not-Do Safety"],
  },
  {
    id: "natural-breath",
    num: 4,
    title: "Natural Breath Awareness",
    sanskrit: "Sahaja Shvasa Darshana",
    safety: "Beginner-Safe",
    essence: "Observe before you control.",
    purpose: "Natural breath awareness reveals the existing state of prana without forcing it into a technique.",
    safeUnderstanding: "Notice speed, texture, location, pauses, and emotional tone. Let breath become known before it is regulated.",
    deepKnowledge: "This stage begins pratyahara quietly: attention stops chasing objects and returns to the body-breath field.",
    protectedBoundary: "No deliberate retention, ratio, pressure, or breath manipulation here. The practice is witnessing, not fixing.",
    linksTo: ["Pranayama", "Pratyahara", "Sakshi", "Daily Sadhana"],
  },
  {
    id: "foundational-pranayama",
    num: 5,
    title: "Foundational Pranayama",
    sanskrit: "Dirgha, Sama, Mridu Pranayama",
    safety: "Beginner-Safe",
    essence: "Smoothness is greater than intensity.",
    purpose: "Gentle breathing establishes rhythm, softness, and trust in the nervous system.",
    safeUnderstanding: "Full yogic breathing, equal rhythm, longer exhale, and soft bhramari-like calming can support steadiness when practiced gently.",
    deepKnowledge: "Foundational pranayama refines the gross breath so that subtler prana can later become perceptible without strain.",
    protectedBoundary: "No fast breathing, aggressive inhale/exhale, forced kapalabhati, bhastrika, or retention as beginner practice.",
    linksTo: ["Pranayama", "Bhramari", "Practice Lanes", "Nervous System"],
  },
  {
    id: "nadi-shuddhi",
    num: 6,
    title: "Nadi Shuddhi and Nadi Shodhana",
    sanskrit: "Purification and Balancing of Channels",
    safety: "Steady Practice",
    essence: "Balance ida and pingala before seeking sushumna.",
    purpose: "Nadi-oriented practice harmonizes the left-right, lunar-solar, cooling-warming tendencies of the pranic system.",
    safeUnderstanding: "Alternate-nostril practice is approached gently, without strain, competition, or dramatic breath lengthening.",
    deepKnowledge: "Ida and pingala symbolize the dual currents of the organism. Sushumna is not forced open; it becomes meaningful when dual currents quiet naturally.",
    protectedBoundary: "No ratio escalation, kumbhaka insertion, or sushumna activation claims without qualified guidance.",
    linksTo: ["Nadi", "Ida", "Pingala", "Sushumna", "Stage 8"],
  },
  {
    id: "pranic-stabilization",
    num: 7,
    title: "Pranic Stabilization Through the Five Vayus",
    sanskrit: "Pancha Vayu Samanvaya",
    safety: "Steady Practice",
    essence: "The currents must harmonize before they are directed.",
    purpose: "The seeker learns how prana, apana, samana, udana, and vyana relate to breath, digestion, grounding, speech, attention, and whole-body vitality.",
    safeUnderstanding: "Observe whether practice leaves you grounded, clear, warm, centered, and kind. These are better signs than dramatic sensations.",
    deepKnowledge: "Mula bandha relates to apana, uddiyana to samana and upward lift, jalandhara to udana regulation, and mudra to circuit sealing.",
    protectedBoundary: "Do not diagnose yourself or others through vayu language. Do not treat vayu maps as medical treatment or rigid energetic labeling.",
    linksTo: ["Vayu", "Prana", "Apana", "Samana", "Udana", "Vyana"],
  },
  {
    id: "bandha-preparation",
    num: 8,
    title: "Bandha Preparation",
    sanskrit: "Bandha Purva-Sadhana",
    safety: "Steady Practice",
    essence: "Learn the regions before applying the locks.",
    purpose: "Preparation develops root, abdomen, diaphragm, throat, and spinal awareness without creating pressure.",
    safeUnderstanding: "The public-safe entry is awareness: root awareness, abdomen awareness, throat relaxation, posture alignment, and breath smoothness.",
    deepKnowledge: "Bandha becomes real only when attention, breath, and pranic movement cooperate. Before that, it is only muscular effort.",
    protectedBoundary: "No strong contractions, retention-linked locks, pelvic gripping, abdominal vacuum, or neck compression from written instruction.",
    linksTo: ["Bandha", "Mula Bandha", "Uddiyana", "Jalandhara", "Stage 9"],
  },
  {
    id: "main-bandhas",
    num: 9,
    title: "The Main Bandhas",
    sanskrit: "Mula, Uddiyana, Jalandhara",
    safety: "Teacher-Guided",
    essence: "Contain, lift, and seal the current.",
    purpose: "The three principal locks organize prana at the root, navel/diaphragm, and throat gateways.",
    safeUnderstanding: "Study their meaning and symbolic-pranic function before attempting technical practice.",
    deepKnowledge: "Mula refines apana, uddiyana suggests upward flight, jalandhara regulates the upward stream, and mahabandha closes the circuit.",
    protectedBoundary: "Mahabandha, retention-linked bandha, strong uddiyana, and advanced combinations require a competent teacher and stable preparation.",
    linksTo: ["Mahabandha", "Kumbhaka", "Pranayama", "Mudra", "Teacher Guidance"],
  },
  {
    id: "mudra-layer",
    num: 10,
    title: "Mudra Layer",
    sanskrit: "Conscious Energy Seal",
    safety: "Steady Practice",
    essence: "Gesture becomes seal when body, prana, mind, and intention align.",
    purpose: "Mudra gives form to inner current: some mudras support meditation safely, while others belong to advanced hatha/tantric practice.",
    safeUnderstanding: "Chin, jnana, anjali, and simple heart-oriented mudras can support humility, attention, and mantra when used gently.",
    deepKnowledge: "Mudras range from hasta mudra to kaya mudra, mana mudra, bandha-linked mudra, khechari, mahamudra, vajroli, and shakti chalana.",
    protectedBoundary: "Khechari, mahamudra, mahavedha, vajroli/sahajoli/amaroli, and shakti chalana are not public how-to practices.",
    linksTo: ["Mudra", "Mahamudra", "Khechari", "Vajroli", "Shakti Chalana"],
  },
  {
    id: "bandha-mudra-integration",
    num: 11,
    title: "Bandha + Mudra Integration",
    sanskrit: "Pranic Circuit Sealing",
    safety: "Teacher-Guided",
    essence: "The current is contained, directed, sealed, and interiorized.",
    purpose: "Integration joins posture, breath, bandha, mudra, mantra, attention, and sometimes retention into one subtle circuit.",
    safeUnderstanding: "Public Sadhana OS treats this as architecture and readiness knowledge, not as a recipe.",
    deepKnowledge: "This is where hatha becomes inner technology: the body is no longer exercise-only, breath is no longer relaxation-only, and attention is no longer ordinary thinking.",
    protectedBoundary: "No combined techniques, breath-retention formulas, chakra activation sequences, kundalini procedures, or formal kriya instructions are given publicly.",
    linksTo: ["Antar Kriya", "Kundalini", "Kriya", "Guru Discernment"],
  },
  {
    id: "mantra-nada",
    num: 12,
    title: "Mantra and Nada",
    sanskrit: "Sacred Sound Current",
    safety: "Steady Practice",
    essence: "Sound sanctifies prana and draws it inward.",
    purpose: "Mantra and inner listening protect pranic practice from egoic force by giving the current devotion and direction.",
    safeUnderstanding: "Use simple, non-secret mantra, so'ham awareness, or gentle inner listening without forcing visions or sounds.",
    deepKnowledge: "Nada-laya moves from audible sound, to mantra current, to subtle inner sound, to silence. The sound is a doorway, not the destination.",
    protectedBoundary: "No secret bija initiation claims, deity-specific ritual procedure, forced nada chasing, or tinnitus romanticization.",
    linksTo: ["Mantra", "Nada", "AUM", "Japa", "Stage 12"],
  },
  {
    id: "interiorization",
    num: 13,
    title: "Pratyahara to Dharana",
    sanskrit: "Return of the Senses → One-Pointed Holding",
    safety: "Steady Practice",
    essence: "The current withdraws from scattering and learns one-pointedness.",
    purpose: "Pratyahara prevents prana from leaking through endless sensory reaction; dharana gathers it into a stable point.",
    safeUnderstanding: "Practice quiet sitting, sense-restraint, mantra, breath at the nostrils, heart awareness, or witness observation according to readiness.",
    deepKnowledge: "When prana stops being pulled outward by indriyas, mind becomes fit for single-stream attention.",
    protectedBoundary: "Do not use concentration to create pressure in the head, force ajna focus, or suppress emotion into numbness.",
    linksTo: ["Pratyahara", "Dharana", "Indriya", "Sakshi"],
  },
  {
    id: "dhyana-samadhi-integration",
    num: 14,
    title: "Dhyana, Samadhi, and Living Awareness",
    sanskrit: "Unbroken Current → Absorption → Integration",
    safety: "Doctrine + Caution",
    essence: "The purified current becomes unbroken, then transparent to awareness.",
    purpose: "Dhyana matures concentration into flow; samadhi dissolves the centrality of the separate knower; integration proves the depth in daily life.",
    safeUnderstanding: "Do not chase samadhi. Let ethical life, steady practice, mantra, humility, and service prepare the conditions.",
    deepKnowledge: "Kevala-like breath stillness, nada absorption, laya, siddhis, and subtle experiences may appear in advanced terrain, but none are the final identity.",
    protectedBoundary: "No enlightenment claims, siddhi chasing, breath-suspension imitation, or abandonment of ordinary responsibility.",
    linksTo: ["Dhyana", "Samadhi", "Sacred Integration", "Sahaja Karma Yoga"],
  },
];


export type AdvancedPracticeTone = "daily" | "intermediate" | "teacher" | "knowledge";

export type AdvancedPracticeFamily = {
  id: string;
  title: string;
  sanskrit: string;
  family: string;
  tone: AdvancedPracticeTone;
  role: string;
  mergeNote: string;
  absorptionValue: string;
};

export type AbsorptionSequenceStep = {
  id: string;
  num: number;
  title: string;
  sanskrit: string;
  tone: AdvancedPracticeTone;
  job: string;
  practiceLogic: string;
  whyPowerful: string;
  safetyGate: string;
};

export type TechniqueCluster = {
  title: string;
  insight: string;
  items: string[];
};

export const ADVANCED_TECHNIQUE_AUDIT: TechniqueCluster[] = [
  {
    title: "Bhramari and Shanmukhi are paired, not identical",
    insight:
      "Bhramari is the humming breath. Shanmukhi or Yoni Mudra is the six-gate sense-withdrawal seal. They often become one absorption package because the mudra blocks outward input while the hum draws attention toward nada.",
    items: ["Bhramari = sound/breath", "Shanmukhi = sensory gate seal", "Combined use = Bhramari-Nada-Pratyahara family"],
  },
  {
    title: "Maha Mudra, Maha Bandha, and Maha Vedha form one great cluster",
    insight:
      "They should be studied together as the Maha-Traya. Maha Mudra sets the circuit, Maha Bandha locks the circuit, and Maha Vedha is the activating or piercing principle. They are close relatives, not duplicates.",
    items: ["Maha Mudra = seal", "Maha Bandha = lock", "Maha Vedha = activation / piercing"],
  },
  {
    title: "Shakti Chalana is not the same as Maha-Traya",
    insight:
      "Shakti Chalana belongs to the kundalini-moving family. It may use breath, locks, mudra, and attention, but its target is the stirring and movement of shakti toward sushumna, so it stays a separate protected cluster.",
    items: ["Maha-Traya prepares and pressurizes", "Shakti Chalana moves the deeper current", "Both are teacher-only in technical form"],
  },
  {
    title: "Vajroli, Sahajoli, and Amaroli belong to one protected family",
    insight:
      "For a clean map, do not count them as three independent master techniques. Keep Vajroli as the family heading, with Sahajoli and Amaroli as sub-variants. This prevents list inflation and keeps the safety boundary clear.",
    items: ["Vajroli = master heading", "Sahajoli + Amaroli = sub-variants", "Knowledge-only, not a public practice module"],
  },
];

export const ADVANCED_PRACTICE_FAMILIES: AdvancedPracticeFamily[] = [
  {
    id: "nadi-shodhana",
    title: "Nadi Shodhana / Nadi Shuddhi",
    sanskrit: "Nāḍī Śodhana",
    family: "Pranayama Foundation",
    tone: "daily",
    role: "Balance ida and pingala before seeking deeper sushumna-oriented practice.",
    mergeNote: "Kept separate from the eight kumbhakas because it is the purifier and balancer that prepares them.",
    absorptionValue: "Creates the quiet channel-field needed for pratyahara, dharana, and dhyana.",
  },
  {
    id: "eight-kumbhakas",
    title: "Eight Classical Kumbhakas",
    sanskrit: "Sūrya Bhedana, Ujjāyī, Sītkārī, Śītalī, Bhastrikā, Bhrāmarī, Mūrchā, Plāvinī",
    family: "Pranayama Power Set",
    tone: "teacher",
    role: "The classical breath technologies that heat, cool, stabilize, sound, suspend, and refine prana.",
    mergeNote: "Antara and bahya are phases inside kumbhaka, not separate master headings in this map.",
    absorptionValue: "Bhramari and Ujjayi are strongest for inwardness; Murcha and Plavini remain rare teacher-only knowledge.",
  },
  {
    id: "sahita-kevala",
    title: "Sahita to Kevala Kumbhaka",
    sanskrit: "Sahita → Kevala Kumbhaka",
    family: "Retention Maturation",
    tone: "teacher",
    role: "Deliberate retention matures toward effortless stillness of breath when the system is ready.",
    mergeNote: "Kevala is treated as culmination of pranayama, not a casual additional technique.",
    absorptionValue: "Breath stillness supports mind stillness, but imitation is unsafe and spiritually misleading.",
  },
  {
    id: "bandha-traya",
    title: "Bandha-Traya and Maha Bandha",
    sanskrit: "Mūla, Uḍḍiyāna, Jālandhara → Mahā Bandha",
    family: "Pranic Lock System",
    tone: "teacher",
    role: "Root, abdomen, and throat gateways contain, lift, and seal the pranic current.",
    mergeNote: "Mahabandha is counted as the integrated lock package, not as an unrelated fourth lock.",
    absorptionValue: "Prevents the practice from remaining only respiratory; it turns breath work into an inner circuit.",
  },
  {
    id: "maha-traya",
    title: "Maha-Traya",
    sanskrit: "Mahā Mudrā → Mahā Bandha → Mahā Vedha",
    family: "Great Seal Cluster",
    tone: "knowledge",
    role: "Set the circuit, lock the circuit, then activate the piercing principle.",
    mergeNote: "Grouped as one cluster because the three are closely sequenced, while still retaining their distinct roles.",
    absorptionValue: "One of the strongest traditional hatha clusters for pranic containment and interiorization.",
  },
  {
    id: "inner-seals",
    title: "Khechari / Nabho, Shambhavi, Yoni-Shanmukhi",
    sanskrit: "Khecarī / Nabho, Śāmbhavī, Yoni / Ṣaṇmukhī",
    family: "Inward-Sealing Mudras",
    tone: "intermediate",
    role: "Tongue, gaze, and sensory gates turn attention from outward objects toward inner current.",
    mergeNote: "Nabho is the mild tongue-palate family; full Khechari is protected. Yoni and Shanmukhi are treated as one sensory-withdrawal family.",
    absorptionValue: "Directly supports pratyahara, nada, dharana, and meditation stability.",
  },
  {
    id: "shakti-chalana",
    title: "Shakti Chalana Mudra",
    sanskrit: "Śakti Cālana Mudrā",
    family: "Kundalini Movement",
    tone: "knowledge",
    role: "Stirring or moving shakti toward the central channel in traditional hatha-kundalini language.",
    mergeNote: "Not merged with Maha-Traya; it is a separate kundalini-moving family that may use similar tools.",
    absorptionValue: "Powerful in the map, but not placed in public daily routine or written how-to instruction.",
  },
  {
    id: "vajroli-family",
    title: "Vajroli Family",
    sanskrit: "Vajrolī with Sahajolī and Amarolī",
    family: "Bindu / Vitality Conservation",
    tone: "knowledge",
    role: "A protected family around conservation, reversal, and esoteric vitality doctrines.",
    mergeNote: "Sahajoli and Amaroli are retained as sub-variants under Vajroli instead of being counted as separate top-level modules.",
    absorptionValue: "Important for historical completeness, but not needed for the practical absorption spine.",
  },
  {
    id: "nada-laya",
    title: "Bhramari to Nadanusandhana and Laya",
    sanskrit: "Bhrāmarī → Nāḍānusandhāna → Laya Yoga",
    family: "Sound Absorption",
    tone: "daily",
    role: "Sound becomes the bridge from breath to pratyahara, dharana, dhyana, and absorption.",
    mergeNote: "Nada dharana, nadanusandhana, and laya are staged as one sound-absorption river rather than scattered items.",
    absorptionValue: "This is the cleanest samadhi-facing pathway to emphasize without exposing unsafe retention or kundalini recipes.",
  },
  {
    id: "ajapa-dharana-dhyana",
    title: "Ajapa Japa, Dharana, and Dhyana",
    sanskrit: "Ajapa Japa → Dhāraṇā → Dhyāna",
    family: "Meditation Stabilization",
    tone: "daily",
    role: "Mantra-breath awareness stabilizes one-pointedness until meditation becomes continuous.",
    mergeNote: "Samadhi is not counted as a technique here; it is the absorption outcome of mature practice.",
    absorptionValue: "Turns powerful hatha methods into actual inner stillness instead of energetic fascination.",
  },
];


export type EliteAbsorptionFlowNode = {
  num: number;
  technique: string;
  stageHome: string;
  role: string;
  safety: "Daily-Safe" | "Teacher-Guided" | "Teacher-Only" | "Knowledge-Only";
};

export const ELITE_ABSORPTION_CANONICAL_FLOW: EliteAbsorptionFlowNode[] = [
  {
    num: 1,
    technique: "Nāḍī Śodhana",
    stageHome: "Stage 8 · Pranayama",
    role: "Balances ida-pingala and prepares the breath-field before deeper inner work.",
    safety: "Daily-Safe",
  },
  {
    num: 2,
    technique: "Bhrāmarī / Ujjāyī",
    stageHome: "Stage 8 · Pranayama",
    role: "Turns breath into inward vibration; Bhramari is the bridge toward nada.",
    safety: "Daily-Safe",
  },
  {
    num: 3,
    technique: "Jālandhara + Mūla + Uḍḍiyāna",
    stageHome: "Stage 9 · Bandha",
    role: "The three gates contain, lift, and stabilize prana when properly learned.",
    safety: "Teacher-Guided",
  },
  {
    num: 4,
    technique: "Mahā Bandha",
    stageHome: "Stage 9 · Bandha / Stage 10 · Mudra Bridge",
    role: "Integrates the lock-system into one protected pranic seal.",
    safety: "Teacher-Only",
  },
  {
    num: 5,
    technique: "Mahā Mudrā",
    stageHome: "Stage 10 · Mudra",
    role: "Sets the great seal and prepares the inner circuit.",
    safety: "Teacher-Guided",
  },
  {
    num: 6,
    technique: "Mahā Vedha",
    stageHome: "Stage 10 · Mudra → Stage 11 · Antar Kriya Bridge",
    role: "The Great Piercing: activation logic after Mahā Bandha, not a separate stage.",
    safety: "Teacher-Only",
  },
  {
    num: 7,
    technique: "Śakti Cālana",
    stageHome: "Stage 11 · Antar Kriya",
    role: "Protected kundalini-moving family; placed after pranayama, bandha, and mudra are established.",
    safety: "Teacher-Only",
  },
  {
    num: 8,
    technique: "Khecarī / Nabho",
    stageHome: "Stage 10 · Mudra / Stage 11 · Antar Kriya",
    role: "Tongue-palate inward sealing family; Nabho is the safer conceptual bridge, full Khechari is protected.",
    safety: "Teacher-Only",
  },
  {
    num: 9,
    technique: "Śāmbhavī",
    stageHome: "Stage 10 · Mudra → Stage 14 · Dhāraṇā",
    role: "Inner gaze stabilizes the attention-current and prepares one-pointed concentration.",
    safety: "Teacher-Guided",
  },
  {
    num: 10,
    technique: "Yoni / Ṣaṇmukhī",
    stageHome: "Stage 10 · Mudra → Stage 13 · Pratyāhāra",
    role: "Closes the sensory gates; pairs naturally with Bhramari but is not identical to it.",
    safety: "Teacher-Guided",
  },
  {
    num: 11,
    technique: "Nāḍānusandhāna",
    stageHome: "Stage 11 · Antar Kriya / Stage 13 · Pratyāhāra",
    role: "Traces the inner sound-current from Bhramari toward subtle absorption.",
    safety: "Teacher-Guided",
  },
  {
    num: 12,
    technique: "Laya Yoga",
    stageHome: "Stage 11 · Antar Kriya → Stage 16 · Samadhi Readiness",
    role: "Dissolution-oriented practice that lets the mind soften into subtler absorption.",
    safety: "Teacher-Guided",
  },
  {
    num: 13,
    technique: "Ajapa Japa",
    stageHome: "Stage 12 · Mantra / Stage 13 · Pratyāhāra",
    role: "Mantra-breath current stabilizes inner continuity without force.",
    safety: "Daily-Safe",
  },
  {
    num: 14,
    technique: "Dhāraṇā",
    stageHome: "Stage 14 · Dharana",
    role: "One chosen object gathers attention into a single current.",
    safety: "Daily-Safe",
  },
  {
    num: 15,
    technique: "Dhyāna",
    stageHome: "Stage 15 · Dhyana",
    role: "The one-pointed current becomes continuous meditation.",
    safety: "Daily-Safe",
  },
];

export const ELITE_ABSORPTION_CANONICAL_LINE =
  "Nāḍī Śodhana → Bhrāmarī/Ujjāyī → Jālandhara + Mūla + Uḍḍiyāna → Mahā Bandha → Mahā Mudrā → Mahā Vedha → Śakti Cālana → Khecarī/Nabho → Śāmbhavī → Yoni/Ṣaṇmukhī → Nāḍānusandhāna → Laya Yoga → Ajapa Japa → Dhāraṇā → Dhyāna";

export const ELITE_ABSORPTION_SEQUENCE: AbsorptionSequenceStep[] = [
  {
    id: "aim-container",
    num: 1,
    title: "Aim and container first",
    sanskrit: "Saṅkalpa, Yama, Niyama, Mitāhāra",
    tone: "daily",
    job: "Make the practice liberation-oriented rather than sensation-oriented.",
    practiceLogic: "Before prana is intensified, motive, food, sleep, speech, and daily conduct must stop leaking the current.",
    whyPowerful: "A clean container prevents advanced technique from strengthening ego, obsession, or instability.",
    safetyGate: "No samadhi chasing, siddhi hunting, extreme fasting, or purity obsession.",
  },
  {
    id: "nadi-balance",
    num: 2,
    title: "Balance the channels",
    sanskrit: "Nāḍī Śodhana",
    tone: "daily",
    job: "Quiet left-right imbalance before deeper inward practice.",
    practiceLogic: "Gentle alternate-nostril practice is the safe purifier before stronger kumbhaka, bandha, and mudra work.",
    whyPowerful: "When ida and pingala settle, attention can stop scattering and dharana becomes more natural.",
    safetyGate: "No ratio escalation or retention insertion without guidance.",
  },
  {
    id: "sound-entry",
    num: 3,
    title: "Enter through sound-breath",
    sanskrit: "Bhrāmarī / gentle Ujjāyī",
    tone: "daily",
    job: "Move from breath control into inward vibration.",
    practiceLogic: "Bhramari is preferred for absorption because its hum naturally points toward nada; gentle Ujjayi can gather the current when suitable.",
    whyPowerful: "Sound gives the mind a subtle object that is easier to follow inward than abstract silence.",
    safetyGate: "Keep it soft. No pressure in the ears, head, throat, or chest.",
  },
  {
    id: "lock-system",
    num: 4,
    title: "Seal the pranic gateways",
    sanskrit: "Mūla, Uḍḍiyāna, Jālandhara → Mahā Bandha",
    tone: "teacher",
    job: "Contain and direct prana rather than letting it dissipate.",
    practiceLogic: "The three bandhas are understood as root lift, upward abdominal current, and throat seal, then integrated as Mahabandha.",
    whyPowerful: "This is the turning point where pranayama becomes circuit science instead of breathing exercise.",
    safetyGate: "Technical bandha with retention is teacher-guided. Public version is only anatomical awareness and respect.",
  },
  {
    id: "maha-traya",
    num: 5,
    title: "Use the Great Three as one cluster",
    sanskrit: "Mahā Mudrā → Mahā Bandha → Mahā Vedha",
    tone: "knowledge",
    job: "Set, lock, and activate the inner circuit.",
    practiceLogic: "Mahā Mudrā sets the seal; Mahā Bandha locks it; Mahā Vedha adds the piercing/activation logic.",
    whyPowerful: "It concentrates the strongest hatha mechanics into one sequence while keeping their roles clear.",
    safetyGate: "Knowledge-only in this public project; no procedural steps, counts, ratios, or forceful actions.",
  },
  {
    id: "shakti-layer",
    num: 6,
    title: "Respect the Shakti layer",
    sanskrit: "Śakti Cālana",
    tone: "knowledge",
    job: "Understand the kundalini-moving family without turning it into a recipe.",
    practiceLogic: "Shakti Chalana is kept separate from Maha-Traya because its aim is moving the deeper current toward sushumna.",
    whyPowerful: "It marks the threshold where hatha becomes direct kundalini language.",
    safetyGate: "Teacher-only. No kundalini activation attempts, chakra forcing, or breath-pressure experiments.",
  },
  {
    id: "inward-mudra",
    num: 7,
    title: "Close the outer gates",
    sanskrit: "Nabho / Khecarī family, Śāmbhavī, Yoni-Ṣaṇmukhī",
    tone: "intermediate",
    job: "Turn tongue, gaze, and senses inward.",
    practiceLogic: "Nabho is the gentle tongue-palate family; full Khechari is protected. Shambhavi stabilizes inner gaze; Shanmukhi closes sensory gates.",
    whyPowerful: "These are among the most direct bridges from pranic practice to pratyahara and dharana.",
    safetyGate: "No anatomical manipulation, extreme tongue practice, eye strain, or sensory suppression.",
  },
  {
    id: "nada-laya",
    num: 8,
    title: "Let sound absorb the mind",
    sanskrit: "Nāḍānusandhāna → Laya Yoga",
    tone: "daily",
    job: "Trace inner sound until attention becomes continuous and quiet.",
    practiceLogic: "Bhramari leads toward listening; listening becomes nada dharana; sustained absorption becomes laya-oriented meditation.",
    whyPowerful: "Nada is the safest elite emphasis because it is profound without needing public disclosure of dangerous mechanics.",
    safetyGate: "Do not romanticize tinnitus, force inner sound, or use practice to avoid medical or psychological care.",
  },
  {
    id: "meditation-lock",
    num: 9,
    title: "Stabilize into meditation",
    sanskrit: "Ajapa Japa → Dhāraṇā → Dhyāna",
    tone: "daily",
    job: "Turn the whole sequence into steady absorption rather than technique collection.",
    practiceLogic: "So'ham or mantra-breath awareness gathers the current; one chosen dharana object becomes continuous dhyana.",
    whyPowerful: "This is where the practice becomes inward transformation instead of advanced-yoga identity.",
    safetyGate: "Samadhi is not forced. Integration, humility, and clean daily action remain the proof.",
  },
];

export const ELITE_ABSORPTION_DAILY_SPINE = [
  "Sankalpa with humility — liberation over sensation.",
  "Gentle Nadi Shodhana — balance before intensity.",
  "Soft Bhramari or Ujjayi — sound-breath inwardness.",
  "Basic root, abdomen, and throat awareness — no forceful locks.",
  "Shambhavi or Yoni-Shanmukhi as mild pratyahara support.",
  "Ajapa Japa or So'ham — one sacred current.",
  "Nada, Jyoti, Bindu, or heart Dharana — choose one object and stay steady.",
  "Dhyana — quiet continuity without chasing samadhi.",
];

export const ELITE_ABSORPTION_PROTECTED_SPINE = [
  "Sahita toward Kevala Kumbhaka",
  "Retention-linked Bandha-Traya and Mahabandha",
  "Maha-Traya: Mahamudra, Mahabandha, Mahavedha",
  "Full Khechari rather than mild Nabho",
  "Shakti Chalana and kundalini movement language",
  "Vajroli-family doctrine: Vajroli, Sahajoli, Amaroli",
  "Deep Nadanusandhana and Laya as formal absorption practice",
];

export const PRANA_VIDYA_PROTECTED_TOPICS = [
  "Forced kumbhaka and long retention ratios",
  "Kevala kumbhaka imitation",
  "Mahabandha, mahamudra, and mahavedha",
  "Khechari, vajroli, sahajoli, and amaroli",
  "Shakti chalana and kundalini activation attempts",
  "Chakra-opening procedures and energy forcing",
  "Nada laya, bindu, and amrita as practice recipes",
  "Siddhi-oriented samyama or vibhuti experiments",
  "Strong shatkarma, formal kriya, and initiation-only sequences",
];

export const PRANA_VIDYA_DAILY_SEQUENCE = [
  "Remember the aim and make a quiet sankalpa.",
  "Review one yama or niyama in ordinary life.",
  "Use simple cleansing and sukshma movement, not extreme purification.",
  "Practice steady asana and complete with shavasana.",
  "Observe the natural breath before regulating it.",
  "Use gentle nadi shodhana or calming breath according to suitability.",
  "Rest in a simple mudra such as chin, jnana, anjali, or heart-oriented awareness.",
  "Let mantra or so'ham draw the current inward.",
  "Move from pratyahara to dharana to dhyana without force.",
  "Close with gratitude and carry prana into karma yoga, bhakti, clean speech, and service.",
];
