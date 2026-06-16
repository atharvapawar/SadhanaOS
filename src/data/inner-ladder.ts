export type InnerLadderSafety = "Foundation" | "Meditation" | "Practice with Care" | "Teacher-Guided" | "Samadhi Doctrine" | "Liberation Doctrine";

export interface InnerLadderStage {
  num: number;
  state: string;
  sanskrit: string;
  safety: InnerLadderSafety;
  whatHappens: string;
  seekerExperience: string;
  supportivePractice: string;
  distortionWarning: string;
  integrationKey: string;
  stageAnchors: number[];
}

export interface InnerLadderPrinciple {
  title: string;
  body: string;
}

export interface InnerLadderBridgeTechnique {
  title: string;
  category: string;
  placement: string;
  function: string;
  safety: InnerLadderSafety;
  notSameAs: string;
  relatedTerms: string[];
  stageAnchors: number[];
}

export const INNER_LADDER_PRINCIPLES: InnerLadderPrinciple[] = [
  {
    title: "This is a synthesis, not one single scripture-list.",
    body: "The ladder brings together Vyasa's five chitta-bhumis, Patanjali's dharana-dhyana-samadhi progression, samprajnata samadhi refinements, asamprajnata/nirbija samadhi, and the liberation language of kaivalya or moksha.",
  },
  {
    title: "The lower states are diagnostic, not shame labels.",
    body: "Kshipta, mudha, and vikshipta do not mean the seeker is bad. They name the condition of the mind-field so practice can become intelligent instead of self-punishing.",
  },
  {
    title: "Samadhi stages are doctrine-first in public learning.",
    body: "Gross-object, subtle-object, bliss, I-am-ness, objectless, and seedless samadhi are explained as maps. The site does not turn them into performance targets, attainment claims, or DIY advanced practice instructions.",
  },
  {
    title: "Liberation is not a temporary state.",
    body: "A meditative state may come and go. Kaivalya or moksha points to freedom from misidentification itself. Sadhana OS therefore carries the ladder into living awareness, service, humility, and non-clinging action.",
  },
];

export const INNER_LADDER_BRIDGE_TECHNIQUES: InnerLadderBridgeTechnique[] = [
  {
    title: "Trataka",
    category: "Sensory Bridge",
    placement: "Pratyahara → Dharana",
    function: "Fixed gazing gathers wandering senses into one support and trains the attention to stay with a single point.",
    safety: "Practice with Care",
    notSameAs: "Eye strain, staring contest, or a vision trick",
    relatedTerms: ["Pratyahara", "Dharana", "Ekagrata", "Mantra"],
    stageAnchors: [13, 14],
  },
  {
    title: "Nada",
    category: "Sound Bridge",
    placement: "Mantra → Pratyahara → Dhyana",
    function: "Sacred sound turns active repetition into receptive listening and can carry awareness inward toward subtler currents.",
    safety: "Practice with Care",
    notSameAs: "Sound-chasing, tinnitus obsession, or proof of attainment",
    relatedTerms: ["Mantra", "Pratyahara", "Dhyana", "Laya"],
    stageAnchors: [12, 13, 15, 16],
  },
  {
    title: "Shambhavi Mudra",
    category: "Attention Mudra",
    placement: "Pratyahara → Dharana",
    function: "Inward eyebrow-center attention supports one-pointedness and steadies the mind without forcing the senses.",
    safety: "Practice with Care",
    notSameAs: "Tension at the brow, trance display, or a posture of superiority",
    relatedTerms: ["Pratyahara", "Dharana", "Dhyana", "Ajna"],
    stageAnchors: [13, 14, 15],
  },
  {
    title: "Khechari Mudra",
    category: "Advanced Internal Mudra",
    placement: "Pratyahara → Dhyana",
    function: "Teacher-guided internalization associated with deep inwardness, subtle sound sensitivity, and reduced outward pull.",
    safety: "Teacher-Guided",
    notSameAs: "Tongue forcing, shortcut claims, or a public DIY technique",
    relatedTerms: ["Pratyahara", "Nada", "Dhyana", "Mudra"],
    stageAnchors: [10, 11, 13, 16],
  },
  {
    title: "Maha Bandha",
    category: "Pranic Lock",
    placement: "Pranayama → Bandha",
    function: "The great lock combines the principal bandhas and organizes prana through a more integrated pressure-and-direction pattern.",
    safety: "Teacher-Guided",
    notSameAs: "Muscular squeezing, breath-contest, or energy forcing",
    relatedTerms: ["Pranayama", "Bandha", "Maha Mudra", "Kumbhaka"],
    stageAnchors: [8, 9, 10, 11],
  },
  {
    title: "Maha Mudra",
    category: "Composite Seal",
    placement: "Asana → Pranayama → Bandha → Mudra",
    function: "A classical seal that gathers body, breath, lock, and attention into one integrated pranic discipline.",
    safety: "Teacher-Guided",
    notSameAs: "Stretching alone, quick kundalini claims, or a performance posture",
    relatedTerms: ["Asana", "Pranayama", "Bandha", "Mudra"],
    stageAnchors: [7, 8, 9, 10, 11],
  },
];

export const INNER_LADDER_STAGES: InnerLadderStage[] = [
  {
    num: 1,
    state: "Chaotic scattered mind",
    sanskrit: "Kṣipta",
    safety: "Foundation",
    whatHappens: "The mind jumps from desire to fear, memory, planning, comparison, fantasy, and reaction. Rajas dominates the mind-field.",
    seekerExperience: "Restlessness, compulsive phone-checking, overthinking, emotional reactivity, inability to sit, and feeling dragged by outer triggers.",
    supportivePractice: "Ground the day through sleep, food rhythm, simple asana, walking, yama-niyama reflection, and very short breath observation without force.",
    distortionWarning: "Do not attempt strong pranayama, kundalini methods, or intense meditation to overpower this state. First stabilize the body-life rhythm.",
    integrationKey: "Reduce stimulation before increasing technique.",
    stageAnchors: [1, 3, 5],
  },
  {
    num: 2,
    state: "Dull, sleepy, heavy mind",
    sanskrit: "Mūḍha",
    safety: "Foundation",
    whatHappens: "The mind is not wildly active, but it is unclear, foggy, lethargic, tamasic, or avoidant. It may look calm while actually being dull.",
    seekerExperience: "Sleepiness during practice, lack of motivation, low clarity, numbness, procrastination, and mistaking heaviness for peace.",
    supportivePractice: "Use light movement, sunlight, sattvic food, cleansing routine, gentle energizing asana, devotional chanting, and clear daily sankalpa.",
    distortionWarning: "Do not call dullness samadhi or deep peace. True stillness is luminous and aware, not collapsed or unconscious.",
    integrationKey: "Awaken clarity without aggression.",
    stageAnchors: [5, 6, 7],
  },
  {
    num: 3,
    state: "Partly focused, partly distracted",
    sanskrit: "Vikṣipta",
    safety: "Foundation",
    whatHappens: "The mind can focus for some time, but distractions still interrupt. Sattva is rising, yet rajas and tamas still pull attention away.",
    seekerExperience: "You can practice for a few minutes, feel genuine clarity, then get pulled into thought, memory, desire, or dullness again.",
    supportivePractice: "Repeatable daily sadhana, mantra, nadi shodhana without retention, study, journaling, and short dharana objects such as breath, mantra, or heart awareness.",
    distortionWarning: "Do not become discouraged by fluctuation. Vikshipta is often the first real sign that the mind is becoming trainable.",
    integrationKey: "Consistency becomes more important than intensity.",
    stageAnchors: [8, 12, 14],
  },
  {
    num: 4,
    state: "Stable one-pointed focus",
    sanskrit: "Ekāgra",
    safety: "Meditation",
    whatHappens: "Attention gathers around one object and remains there with increasing steadiness. This is the mind becoming a usable instrument for inner yoga.",
    seekerExperience: "Breath, mantra, light, inquiry, or deity-form can stay present without constant effort. Distraction still appears, but no longer rules the practice.",
    supportivePractice: "Dharana, mantra japa, steady seated posture, gentle pranayama, pratyahara, and reducing sensory scatter in daily life.",
    distortionWarning: "Do not turn focus into harsh control. Ekagra should be steady and luminous, not tense, rigid, or egoic.",
    integrationKey: "One-pointedness should make daily life calmer and more ethical.",
    stageAnchors: [13, 14, 15],
  },
  {
    num: 5,
    state: "Unbroken concentration",
    sanskrit: "Deep Dhāraṇā moving toward Dhyāna",
    safety: "Meditation",
    whatHappens: "The chosen object remains continuously present. The gap between remembering and forgetting becomes smaller until concentration starts flowing by itself.",
    seekerExperience: "There is less struggle. Practice feels like a steady current rather than repeated effort. The object becomes more intimate and less external.",
    supportivePractice: "Single-object dharana, clean lifestyle, stable practice duration, mantra refinement, and gentle contemplation after practice.",
    distortionWarning: "Do not chase visions or intensity. The purpose is continuity of awareness, not spiritual entertainment.",
    integrationKey: "Let focus soften into flow.",
    stageAnchors: [14, 15],
  },
  {
    num: 6,
    state: "Meditative flow",
    sanskrit: "Dhyāna",
    safety: "Meditation",
    whatHappens: "Attention flows toward the object without interruption. Meditation is no longer only something the practitioner does; it begins to happen as a continuous current.",
    seekerExperience: "Time may soften, the body becomes less central, thought becomes quiet, and the meditation object feels alive or luminous.",
    supportivePractice: "Allow the current to continue without excitement. Close with grounding, gratitude, and normal duties.",
    distortionWarning: "Do not claim attainment after a good session. Dhyana must mature through humility and repeated stabilization.",
    integrationKey: "Meditation should reduce egoic reaction outside the seat.",
    stageAnchors: [15, 16, 17],
  },
  {
    num: 7,
    state: "Gross-object samadhi",
    sanskrit: "Savitarka / Nirvitarka Samādhi",
    safety: "Samadhi Doctrine",
    whatHappens: "Absorption deepens around a gross object such as breath, mantra sound, body, form, image, deity, or a clear meditation support. Conceptual traces may remain and later refine.",
    seekerExperience: "The object becomes vivid and absorbing. The separation between observer and object weakens, though subtle knowing of the object remains.",
    supportivePractice: "Study this as doctrine and continue stable dharana-dhyana practice under safe conditions. Let fascination dissolve into steadiness.",
    distortionWarning: "Do not mistake a powerful object-absorption for final realization. Gross-object samadhi still has a support.",
    integrationKey: "Respect absorption, but do not cling to it.",
    stageAnchors: [14, 15, 16],
  },
  {
    num: 8,
    state: "Subtle-object samadhi",
    sanskrit: "Savicāra / Nirvicāra Samādhi",
    safety: "Samadhi Doctrine",
    whatHappens: "Awareness refines from gross support into subtler principles: inner space, subtle meaning, tanmatra, pranic intelligence, or deep contemplative essence.",
    seekerExperience: "Meditation becomes more interior and subtle. The object is not merely seen; its subtle principle is intuited.",
    supportivePractice: "Continue grounding, humility, and teacher-guided clarification if the practice becomes highly subtle or destabilizing.",
    distortionWarning: "Do not convert subtle perception into siddhi-chasing, chakra obsession, or claims of superiority.",
    integrationKey: "Subtlety is valuable only when it increases freedom from ego.",
    stageAnchors: [12, 14, 15, 16],
  },
  {
    num: 9,
    state: "Bliss absorption",
    sanskrit: "Ānanda Samādhi",
    safety: "Samadhi Doctrine",
    whatHappens: "The object becomes extremely subtle and a refined bliss, peace, sweetness, or devotional rasa becomes prominent.",
    seekerExperience: "Deep joy, lightness, peace, love, or sacred sweetness may appear. The mind wants to return to that state again and again.",
    supportivePractice: "Offer bliss into gratitude and bhakti. Let it purify the heart without becoming a possession.",
    distortionWarning: "Bliss is not liberation. Attachment to bliss can become a golden chain.",
    integrationKey: "Let bliss become compassion, not addiction.",
    stageAnchors: [12, 15, 16, 17],
  },
  {
    num: 10,
    state: "I-am-ness absorption",
    sanskrit: "Asmitā Samādhi",
    safety: "Samadhi Doctrine",
    whatHappens: "Even bliss becomes secondary. A subtle sense of pure beingness or I-am-ness remains as the refined object of absorption.",
    seekerExperience: "The practitioner may feel only pure presence, subtle identity, or luminous being. Gross personal story is quiet, but a refined knower remains.",
    supportivePractice: "Use viveka: even this refined I-am-ness is known. Do not turn it into spiritual identity.",
    distortionWarning: "Asmitā samadhi can be mistaken for final Self-realization because it is subtle and powerful. The remaining I-sense must still be discerned.",
    integrationKey: "Recognize the witness of even I-am-ness.",
    stageAnchors: [1, 16, 17],
  },
  {
    num: 11,
    state: "Objectless absorption begins",
    sanskrit: "Asamprajñāta Samādhi",
    safety: "Samadhi Doctrine",
    whatHappens: "The ordinary object drops away. There is cessation of manifest cognitive support, while very subtle latent impressions may remain.",
    seekerExperience: "There may be no clear object, no ordinary thought-stream, and no usual meditation support, yet awareness is not ordinary sleep or dullness.",
    supportivePractice: "This belongs to mature samadhi doctrine and qualified guidance. Public Sadhana OS keeps it as map knowledge, not instruction.",
    distortionWarning: "Blankness, dissociation, sleep, or shutdown should not be labeled as asamprajñāta samadhi.",
    integrationKey: "Objectlessness must be luminous, not unconscious.",
    stageAnchors: [16, 17],
  },
  {
    num: 12,
    state: "Controlled / stilled mind-field",
    sanskrit: "Niruddha",
    safety: "Samadhi Doctrine",
    whatHappens: "Mental movements are mastered and vrittis become restrained. In Vyasa's five-state model, niruddha is the fully controlled or stilled mind-state.",
    seekerExperience: "Thought no longer compels identity. The mind becomes transparent, restrained, and available for the deepest absorption and discernment.",
    supportivePractice: "Abhyasa, vairagya, ethical integration, and teacher-guided deepening where needed.",
    distortionWarning: "Do not imitate niruddha by suppressing thought violently or becoming emotionally numb.",
    integrationKey: "Mastery is transparent clarity, not repression.",
    stageAnchors: [14, 15, 16, 17],
  },
  {
    num: 13,
    state: "Seedless samadhi",
    sanskrit: "Nirbīja Samādhi",
    safety: "Liberation Doctrine",
    whatHappens: "Even the seeds that generate future mental activity are dissolved, made inactive, or no longer bind awareness into ordinary identification.",
    seekerExperience: "This is not a mood or pleasant state. It points to the exhaustion of binding seeds and the deepest non-grasping absorption.",
    supportivePractice: "Keep this as sacred doctrine unless a qualified tradition and teacher contextualize it. Continue humility, non-display, and dharmic living.",
    distortionWarning: "Do not claim seedless samadhi from temporary silence, breath-pause, bliss, or a powerful meditation experience.",
    integrationKey: "The deepest absorption leaves no egoic advertisement.",
    stageAnchors: [16, 17, 18],
  },
  {
    num: 14,
    state: "Final liberation",
    sanskrit: "Kaivalya / Mokṣa",
    safety: "Liberation Doctrine",
    whatHappens: "Pure consciousness is free from identification with body, mind, prana, experience, nature, and the movement of the gunas.",
    seekerExperience: "The path matures beyond state-chasing into freedom, clarity, humility, and natural living awareness.",
    supportivePractice: "Let realization express as karma yoga, bhakti, jnana, compassion, truthful action, and non-clinging responsibility.",
    distortionWarning: "Do not use liberation language to avoid ethics, service, body care, grief, relationship, or ordinary duty.",
    integrationKey: "Freedom becomes visible as humble living awareness.",
    stageAnchors: [16, 17, 18],
  },
];

export const INNER_LADDER_SUMMARY = [
  "Scattered mind",
  "Dull mind",
  "Sometimes-focused mind",
  "One-pointed mind",
  "Unbroken focus",
  "Meditative flow",
  "Gross-object samadhi",
  "Subtle-object samadhi",
  "Bliss absorption",
  "I-am-ness absorption",
  "Objectless absorption",
  "Stilled mind-field",
  "Seedless samadhi",
  "Kaivalya / Moksha",
];

export const INNER_LADDER_SAFETY_BOUNDARIES = [
  "The ladder is a map, not a self-certification tool.",
  "Do not diagnose yourself or others as having attained advanced samadhi stages.",
  "Do not use breath retention, kundalini activation, or siddhi practice to jump stages.",
  "Do not mistake dullness, dissociation, sleep, or blankness for samadhi.",
  "Let every higher state be tested through humility, ethics, steadiness, and daily-life integration.",
];
