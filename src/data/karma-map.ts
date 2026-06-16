export type KarmaPrinciple = {
  title: string;
  body: string;
};

export type KarmaChainNode = {
  step: string;
  sanskrit: string;
  meaning: string;
  howItBinds: string;
  purificationKey: string;
  stageAnchors: number[];
};

export type KleshaNode = {
  name: string;
  sanskrit: string;
  root: string;
  modernExpression: string;
  yogicCorrection: string;
  notSameAs: string[];
};

export type KarmaType = {
  name: string;
  sanskrit: string;
  meaning: string;
  seekerMistake: string;
  wiseResponse: string;
};

export type PurificationLane = {
  title: string;
  stageAnchor: string;
  whatItPurifies: string;
  method: string;
  integration: string;
};

export const KARMA_MAP_PRINCIPLES: KarmaPrinciple[] = [
  {
    title: "Karma is residue, not punishment",
    body:
      "Sadhana OS treats karma as the subtle residue of action, intention, speech, and identification. It is not a weapon for blaming suffering or judging another person's life.",
  },
  {
    title: "Samskara is the groove",
    body:
      "Repeated experience leaves impressions in chitta. These impressions become familiar grooves, and the groove begins to feel like personality or destiny.",
  },
  {
    title: "Vasana is the pressure to repeat",
    body:
      "A vasana is the latent tendency or scent of past experience that pushes the mind toward the same object, reaction, fear, or desire again.",
  },
  {
    title: "Liberation is non-identification",
    body:
      "The aim is not to decorate the ego with better karma. The aim is to purify action, weaken compulsive patterning, and recognize the Self beyond the machinery of reaction.",
  },
];

export const BONDAGE_CHAIN: KarmaChainNode[] = [
  {
    step: "Mis-seeing begins",
    sanskrit: "Avidya",
    meaning: "Not seeing reality clearly; mistaking the changing, impure, painful, and not-Self for permanent, pure, satisfying, and Self.",
    howItBinds: "Avidya gives the whole system the wrong reference point: the mind believes it is the separate person rather than the witness of personhood.",
    purificationKey: "Right View, svadhyaya, Vedantic discrimination, and repeated remembrance of what is observed versus the observer.",
    stageAnchors: [1, 2, 16],
  },
  {
    step: "The I-maker forms",
    sanskrit: "Asmita",
    meaning: "Ego-sense or I-am-this identification; the seer is confused with the instruments of seeing.",
    howItBinds: "Roles, memories, body image, intellect, spiritual identity, and emotional history become 'me' and 'mine'.",
    purificationKey: "Humility, witness practice, karma yoga, and refusing to turn experience into self-definition.",
    stageAnchors: [1, 2, 17],
  },
  {
    step: "Attraction crystallizes",
    sanskrit: "Raga",
    meaning: "Attachment to pleasure, repetition of what once felt satisfying, and the desire to possess or repeat experience.",
    howItBinds: "The mind chases what gave pleasure and creates future action from craving rather than dharma.",
    purificationKey: "Aparigraha, contentment, moderation, bhakti, and offering the fruit before the craving hardens.",
    stageAnchors: [3, 4, 18],
  },
  {
    step: "Aversion crystallizes",
    sanskrit: "Dvesha",
    meaning: "Avoidance, hatred, repulsion, or reactive resistance toward what once brought pain.",
    howItBinds: "The mind becomes organized around avoidance and defense, creating new karma through fear, anger, and withdrawal.",
    purificationKey: "Ahimsa, forgiveness, grounding, honest boundaries, and seeing aversion without obeying it blindly.",
    stageAnchors: [3, 13, 17],
  },
  {
    step: "Clinging protects the false self",
    sanskrit: "Abhinivesha",
    meaning: "Deep fear of death, loss, disappearance, and the instinctive clinging to continuity of the separate self.",
    howItBinds: "Even spiritual practice can become a project of self-preservation: my progress, my safety, my immortality, my status.",
    purificationKey: "Death contemplation, surrender, bhakti, service, and recognition of awareness as prior to changing states.",
    stageAnchors: [16, 17, 18],
  },
  {
    step: "Action leaves an imprint",
    sanskrit: "Karma → Samskara",
    meaning: "Intentional action leaves an impression in the mind-field, especially when charged by desire, aversion, fear, pride, or attachment to result.",
    howItBinds: "The impression remains as a subtle memory-groove that shapes future perception and reaction.",
    purificationKey: "Mindful action, repentance without shame, corrective action, japa, svadhyaya, and karma yoga.",
    stageAnchors: [3, 4, 18],
  },
  {
    step: "Imprint becomes tendency",
    sanskrit: "Samskara → Vasana",
    meaning: "A repeated samskara matures into a latent tendency, taste, or subtle scent that pulls future behavior.",
    howItBinds: "The person says 'this is just who I am' when it may actually be a repeated groove asking to be seen and purified.",
    purificationKey: "Tapas, lifestyle rhythm, replacing reactive habits with dharmic habits, and patient repetition of sattvic alternatives.",
    stageAnchors: [4, 5, 18],
  },
  {
    step: "Tendency becomes identity",
    sanskrit: "Vasana → Ahamkara Pattern",
    meaning: "The latent tendency becomes a self-image, role, preference structure, or destiny story.",
    howItBinds: "The pattern becomes defended. The seeker protects the bondage because it now feels like identity.",
    purificationKey: "Witnessing, sangha feedback, guru discernment, humility, and daily action that contradicts the old groove gently but consistently.",
    stageAnchors: [1, 2, 17],
  },
  {
    step: "The cycle weakens",
    sanskrit: "Nishkama Karma",
    meaning: "Action continues, but clinging to personal result begins to dissolve.",
    howItBinds: "If misunderstood, this becomes passivity or spiritual bypass. If understood, it becomes freedom in action.",
    purificationKey: "Act fully, offer the fruit, serve without display, correct mistakes, and let identity soften after action is complete.",
    stageAnchors: [17, 18],
  },
];

export const FIVE_KLESHAS: KleshaNode[] = [
  {
    name: "Avidya",
    sanskrit: "Avidyā",
    root: "Ignorance / mis-seeing",
    modernExpression: "I keep treating body, mood, success, relationship, and spiritual experience as my final identity.",
    yogicCorrection: "Viveka: notice what changes and what knows the change. Begin again from Right View.",
    notSameAs: ["lack of information", "low intelligence", "ordinary confusion"],
  },
  {
    name: "Asmita",
    sanskrit: "Asmitā",
    root: "I-maker / ego-identification",
    modernExpression: "My practice becomes my identity; criticism feels like annihilation; I need to be seen as advanced.",
    yogicCorrection: "Humility, service, witness practice, and refusing to convert insight into superiority.",
    notSameAs: ["healthy self-respect", "basic functional identity", "responsibility"],
  },
  {
    name: "Raga",
    sanskrit: "Rāga",
    root: "Attachment to pleasure",
    modernExpression: "I repeat what gives comfort, validation, bliss, or spiritual sensation even when it weakens freedom.",
    yogicCorrection: "Santosha, aparigraha, moderation, and offering pleasure into gratitude rather than grasping.",
    notSameAs: ["love", "joy", "devotion", "healthy preference"],
  },
  {
    name: "Dvesha",
    sanskrit: "Dveṣa",
    root: "Aversion to pain",
    modernExpression: "I avoid discomfort, feedback, silence, discipline, or emotional truth because it threatens the old pattern.",
    yogicCorrection: "Ahimsa with courage: meet pain gradually, establish boundaries, and stop making avoidance into identity.",
    notSameAs: ["discernment", "safe boundary", "leaving harmful situations"],
  },
  {
    name: "Abhinivesha",
    sanskrit: "Abhiniveśa",
    root: "Clinging to life / fear of dissolution",
    modernExpression: "I fear losing status, body, certainty, control, relationship, or the story of myself.",
    yogicCorrection: "Surrender, death contemplation, bhakti, and recognizing awareness as deeper than the changing personality.",
    notSameAs: ["care for the body", "survival intelligence", "medical caution"],
  },
];

export const KARMA_TYPES: KarmaType[] = [
  {
    name: "Sanchita Karma",
    sanskrit: "Sañcita",
    meaning: "Accumulated karmic storehouse: the total unmanifest reservoir of past impressions and tendencies.",
    seekerMistake: "Using it to make fatalistic claims about destiny or to blame people for suffering.",
    wiseResponse: "Treat it as a doctrine of continuity and responsibility, not as a judgment tool.",
  },
  {
    name: "Prarabdha Karma",
    sanskrit: "Prārabdha",
    meaning: "That portion of karma already ripening as the present body, life-context, and major circumstances.",
    seekerMistake: "Becoming passive: 'this is my karma, so nothing can change.'",
    wiseResponse: "Meet what has ripened with dignity, but still act with dharma now.",
  },
  {
    name: "Agami Karma",
    sanskrit: "Āgāmi",
    meaning: "New karma created through present intention, reaction, choice, speech, and action.",
    seekerMistake: "Thinking small actions do not matter because only big life events count.",
    wiseResponse: "Every moment of intention is a seed. Make the next seed cleaner than the last one.",
  },
  {
    name: "Nishkama Karma",
    sanskrit: "Niṣkāma Karma",
    meaning: "Action performed without selfish clinging to the fruit; the Gita's central purification of action.",
    seekerMistake: "Confusing non-attachment with laziness, indifference, or lack of excellence.",
    wiseResponse: "Act with full care, skill, and love — then release the demand that the result complete your identity.",
  },
];

export const PURIFICATION_LANES: PurificationLane[] = [
  {
    title: "Yama clears harmful action",
    stageAnchor: "Stage 3 — Yama",
    whatItPurifies: "Violence, lying, stealing, compulsive sensuality, grasping, and subtle harm.",
    method: "Pause before speech/action; ask whether this creates clarity or residue.",
    integration: "The first karma-clearing practice is not exotic: stop creating fresh disturbance.",
  },
  {
    title: "Niyama clears lifestyle disorder",
    stageAnchor: "Stage 4 — Niyama",
    whatItPurifies: "Impurity, restlessness, lack of discipline, self-forgetfulness, and egoic independence from the Divine.",
    method: "Purity, contentment, tapas, self-study, and surrender become daily groove-replacement.",
    integration: "A clean rhythm weakens old vasanas more effectively than occasional intensity.",
  },
  {
    title: "Pranayama clears prana-mind agitation",
    stageAnchor: "Stage 8 — Pranayama",
    whatItPurifies: "Reactive breath, scattered energy, and the pranic charge behind old emotional grooves.",
    method: "Gentle breath awareness, nadi shodhana, and bhramari — without force or retention-chasing.",
    integration: "When prana steadies, the urge to obey old samskaras becomes weaker.",
  },
  {
    title: "Mantra clears inner repetition",
    stageAnchor: "Stage 12 — Mantra",
    whatItPurifies: "Compulsive mental loops, fear-statements, shame narratives, and unconscious self-talk.",
    method: "Replace the old inner current with sacred sound, japa, remembrance, and devotion.",
    integration: "Mantra does not suppress the mind; it re-educates the mind's direction.",
  },
  {
    title: "Dhyana reveals the pattern without becoming it",
    stageAnchor: "Stage 15 — Dhyana",
    whatItPurifies: "Identification with thought, memory, and emotional weather.",
    method: "Let attention become continuous enough to see patterns arise and dissolve without ownership.",
    integration: "The pattern weakens when it is seen clearly, not fed, not hated, and not claimed as self.",
  },
  {
    title: "Karma Yoga ends residue in action",
    stageAnchor: "Stage 18 — Sahaja Karma Yoga",
    whatItPurifies: "Self-centered action, result-obsession, and spiritual identity around doing good.",
    method: "Serve, work, speak, create, and correct without making the fruit into ego-food.",
    integration: "Action continues; bondage decreases.",
  },
];

export const KARMA_INQUIRY_PROMPTS = [
  "What action am I repeating that keeps recreating the same inner state?",
  "What pleasure do I chase even when it weakens freedom?",
  "What discomfort do I avoid even when facing it would restore dharma?",
  "Which identity do I defend most strongly when challenged?",
  "What would change today if I acted fully but released the fruit afterward?",
  "Which old pattern needs compassion, and which old pattern needs discipline?",
] as const;

export const KARMA_SAFETY_BOUNDARIES = [
  "Do not use karma to blame victims, justify cruelty, or explain another person's suffering with certainty.",
  "Do not confuse samskara with fixed destiny; patterns are powerful, but practice, grace, support, and dharma matter.",
  "Do not use non-attachment to avoid responsibility, apology, repair, or practical action.",
  "Do not turn vasana analysis into shame. A pattern seen honestly is already beginning to loosen.",
  "Do not abandon medical, psychological, legal, or relational support by saying 'it is only karma'.",
] as const;
