export type DeathLiberationTone = "Doctrine" | "Prana" | "Karma" | "Liberation" | "Ritual";
export type SafetyLevel = "Study" | "Contemplation" | "Family/Lineage Guided" | "Protected";

export type DeathLiberationPrinciple = {
  title: string;
  body: string;
};

export type DeathLiberationMapItem = {
  id: string;
  number: number;
  title: string;
  sanskrit: string;
  tone: DeathLiberationTone;
  safety: SafetyLevel;
  essence: string;
  traditionalLens: string;
  notPrediction: string;
  livingPractice: string[];
  protectedBoundary: string;
  riverLinks: string[];
};

export type DeathLiberationProtocol = {
  title: string;
  when: string;
  steps: string[];
};

export const DEATH_LIBERATION_PRINCIPLES: DeathLiberationPrinciple[] = [
  {
    title: "Death is studied to purify life, not to frighten the seeker",
    body: "Sadhana OS presents death doctrine as sacred orientation: remember the aim, live cleanly, reduce attachment, and mature awareness before the final transition arrives.",
  },
  {
    title: "The final moment echoes lifelong conditioning",
    body: "Anta smriti is not a trick performed at death. It is the natural direction of a mind trained daily through remembrance, devotion, discrimination, karma yoga, and sattvic living.",
  },
  {
    title: "Prana exit doctrine is map literacy, not ritual authority",
    body: "Teachings on udana vayu, brahmarandhra, gates, lokas, and transition belong to traditional metaphysics. They should not be used to predict another person’s destiny or invent ceremonies without lineage support.",
  },
  {
    title: "Moksha is freedom from misidentification",
    body: "Liberation is not merely a better afterlife. The deepest teaching is freedom from the false identity that says, ‘I am only this body, mind, fear, memory, or role.’",
  },
];

export const DEATH_LIBERATION_MAP: DeathLiberationMapItem[] = [
  {
    id: "right-view-of-death",
    number: 1,
    title: "Right View of Death",
    sanskrit: "Mrityu Darshana",
    tone: "Doctrine",
    safety: "Study",
    essence: "The yogic view begins by refusing both denial and fear. Death is approached as a teacher that reveals whether identity is bound to the body-mind or ripened toward the Self.",
    traditionalLens: "The Gita frames the embodied self as deeper than bodily change, and Vedanta investigates the witness that remains prior to waking, dream, sleep, birth, and death.",
    notPrediction: "This does not mean the site can state what happens to a specific person after death. It gives the philosophical map, not a personal verdict.",
    livingPractice: ["Contemplate impermanence without morbidity", "Use mortality to clarify dharma", "Repair relationships and speech while alive"],
    protectedBoundary: "Do not turn death doctrine into fear-based control, fatalism, or afterlife certainty claims about individuals.",
    riverLinks: ["Right View", "Human Architecture", "Vedanta", "Sacred Integration"],
  },
  {
    id: "jiva-and-sukshma-sharira",
    number: 2,
    title: "Jiva and Subtle Continuity",
    sanskrit: "Jiva · Sukshma Sharira",
    tone: "Doctrine",
    safety: "Study",
    essence: "Traditional doctrine distinguishes the physical body from the subtle continuity of mind, prana, samskara, vasana, and karmic tendency.",
    traditionalLens: "Upanishadic and Vedantic streams describe the Self as not reducible to bodily death, while the jiva carries unresolved tendencies within samsara until knowledge or liberation matures.",
    notPrediction: "This is not proof of a particular memory, past-life story, or personal rebirth claim. It is the internal logic of the tradition’s metaphysical map.",
    livingPractice: ["Notice which tendencies repeat", "Purify samskara through conduct", "Live as though every action leaves an impression"],
    protectedBoundary: "Avoid sensational past-life claims, regression fantasies, or using rebirth doctrine to blame suffering people.",
    riverLinks: ["Karma Map", "Klesha", "Samskara", "Vasana"],
  },
  {
    id: "prana-withdrawal",
    number: 3,
    title: "Prana Withdrawal",
    sanskrit: "Prana Utkramana",
    tone: "Prana",
    safety: "Study",
    essence: "In the traditional map, death includes a withdrawal of functions and pranic organization. The body loses coherence as the vital system no longer sustains ordinary embodiment.",
    traditionalLens: "Prana is treated as the animating intelligence behind sensory, mental, and bodily functions. At death, the organized pranic pattern no longer supports the gross body.",
    notPrediction: "This is not medical instruction and should never replace emergency, hospice, palliative, or clinical care.",
    livingPractice: ["Practice gentle breath awareness while healthy", "Respect sleep, digestion, and nervous-system stability", "Do not force prana practices to ‘prepare for death’"],
    protectedBoundary: "Do not attempt to control another person’s prana exit, breathing, or final process through amateur ritual or technique.",
    riverLinks: ["Prana Vidya", "Pranamaya Kosha", "Udana", "Practice Safety"],
  },
  {
    id: "udana-vayu",
    number: 4,
    title: "Udana Vayu and Transition",
    sanskrit: "Udana Vayu",
    tone: "Prana",
    safety: "Contemplation",
    essence: "Udana is associated with upward movement, speech, will, subtle ascent, and transition. It becomes symbolically important in teachings on death and final orientation.",
    traditionalLens: "The pancha vayu model gives different pranic currents different functions. Udana’s upward and expressive quality makes it central to the transition language.",
    notPrediction: "Knowing the word udana does not mean one can diagnose the route of another person’s departure or spiritual state.",
    livingPractice: ["Keep speech truthful and soft", "Practice mantra as remembrance", "Use uprightness and dignity in daily conduct"],
    protectedBoundary: "Advanced udana-oriented kriyas, conscious exit doctrines, and deathbed prana methods remain lineage/family/teacher-guided.",
    riverLinks: ["Pancha Vayu", "Mantra", "Prana Vidya", "Death Doctrine"],
  },
  {
    id: "final-remembrance",
    number: 5,
    title: "Final Remembrance",
    sanskrit: "Anta Smriti",
    tone: "Liberation",
    safety: "Contemplation",
    essence: "The final orientation of consciousness is shaped by lifelong remembrance. What the mind worships daily becomes its natural direction at the threshold.",
    traditionalLens: "The Gita emphasizes remembrance at death, but that remembrance is not isolated from life; it is cultivated through abhyasa, bhakti, karma yoga, and surrender.",
    notPrediction: "No one should claim certainty about another person’s final inner state. The teaching is a call to live in remembrance now.",
    livingPractice: ["Repeat a simple mantra gently", "End the day with gratitude and surrender", "Let daily work become karma yoga"],
    protectedBoundary: "Do not pressure dying people with fear. Offer calm, love, mantra, presence, and respect for their tradition and family.",
    riverLinks: ["Mantra", "Bhakti", "Karma Yoga", "Sacred Integration"],
  },
  {
    id: "gates-and-brahmarandhra",
    number: 6,
    title: "Gates and Brahmarandhra Doctrine",
    sanskrit: "Dvara · Brahmarandhra",
    tone: "Prana",
    safety: "Protected",
    essence: "Traditional teachings speak of bodily gates and the crown aperture as symbolic-esoteric pathways of departure and liberation-oriented ascent.",
    traditionalLens: "These teachings belong to subtle-body metaphysics, mantra, prana, and liberation doctrine; they are not casual visualization instructions.",
    notPrediction: "External signs do not give ordinary people the authority to declare someone’s post-death destiny.",
    livingPractice: ["Keep the crown doctrine as humility, not achievement", "Use it to respect the subtlety of death", "Return to safe remembrance and devotion"],
    protectedBoundary: "No public method for forcing prana through a gate, crown exit, or conscious death practice belongs in Sadhana OS.",
    riverLinks: ["Sushumna", "Sahasrara", "Kundalini", "Samadhi"],
  },
  {
    id: "karma-and-loka",
    number: 7,
    title: "Karma, Loka, and Rebirth",
    sanskrit: "Karma · Loka · Punarjanma",
    tone: "Karma",
    safety: "Study",
    essence: "Traditional cosmology links action, desire, remembrance, and inner tendency with future experience, realms, or rebirth. It teaches responsibility, not fear.",
    traditionalLens: "Gita and Purana streams describe lokas and rebirth within the larger law of karma, while Vedanta points beyond all realms toward the Self.",
    notPrediction: "This module does not assign karmic reasons for events or declare where anyone has gone after death.",
    livingPractice: ["Make actions cleaner today", "Reduce selfish attachment", "Choose seva over self-importance"],
    protectedBoundary: "Do not use karma/rebirth doctrine to shame grief, justify injustice, or avoid compassion.",
    riverLinks: ["Karma Map", "Dharma", "Seva", "Bhagavad Gita"],
  },
  {
    id: "mourning-and-presence",
    number: 8,
    title: "Mourning, Presence, and Sacred Support",
    sanskrit: "Shoka · Sattvic Presence",
    tone: "Ritual",
    safety: "Family/Lineage Guided",
    essence: "Grief is not a failure of wisdom. Sacred support means presence, humility, cultural respect, prayer, and practical care — not spiritual bypassing.",
    traditionalLens: "Families and lineages carry different rites and mourning rhythms. Sadhana OS honors this diversity without pretending to replace priest, family, community, or tradition.",
    notPrediction: "Comforting the grieving does not require metaphysical certainty. Compassion is enough.",
    livingPractice: ["Sit with grief without fixing it", "Offer food, help, presence, and prayer", "Use mantra gently only when welcome"],
    protectedBoundary: "Do not impose rituals, predictions, or philosophical lectures on grieving people.",
    riverLinks: ["Bhakti", "Seva", "Sacred Practice", "Do-Not-Do"],
  },
  {
    id: "moksha",
    number: 9,
    title: "Moksha and Freedom from Return",
    sanskrit: "Moksha · Kaivalya",
    tone: "Liberation",
    safety: "Contemplation",
    essence: "The highest orientation is not fear of rebirth or obsession with afterlife travel, but freedom from the ignorance that binds consciousness to limited identity.",
    traditionalLens: "Yoga speaks of kaivalya, Vedanta of Self-knowledge, Bhakti of union/surrender, and the Gita of liberation through knowledge, devotion, and action without attachment.",
    notPrediction: "No website can certify liberation. The module points to the aim and protects against claims, performance, and spiritual grandiosity.",
    livingPractice: ["Practice non-attachment in action", "Remember the witness", "Serve without egoic claim", "Let devotion soften fear"],
    protectedBoundary: "Do not declare yourself or others liberated because of one experience, deathbed sign, vision, or altered state.",
    riverLinks: ["Samadhi", "Sacred Integration", "Sahaja Karma Yoga", "Jnana"],
  },
];

export const DEATH_LIBERATION_PROTOCOLS: DeathLiberationProtocol[] = [
  {
    title: "Daily Mortality Contemplation",
    when: "When life feels scattered, arrogant, or postponed.",
    steps: [
      "Sit quietly and remember that the body is temporary.",
      "Ask what speech, habit, or duty should be purified today.",
      "Choose one action of repair, gratitude, or service.",
      "End with remembrance rather than fear.",
    ],
  },
  {
    title: "Grief-Safe Response",
    when: "When death is near, recent, or emotionally raw.",
    steps: [
      "Do not explain grief away with philosophy.",
      "Offer presence, food, practical help, and gentle prayer if welcome.",
      "Respect family, medical, hospice, and cultural guidance.",
      "Use doctrine only when it soothes, never to dominate.",
    ],
  },
  {
    title: "Liberation-Oriented Living",
    when: "When the seeker wants death doctrine to transform life now.",
    steps: [
      "Simplify desire and reduce unfinished resentment.",
      "Practice mantra/remembrance daily without force.",
      "Convert work into karma yoga.",
      "Study the Self while living, not only at the end.",
    ],
  },
];

export const DEATH_LIBERATION_RED_LINES = [
  "No predicting another person’s afterlife, loka, rebirth, or liberation status.",
  "No amateur prana-exit, crown-exit, or conscious-death technique instruction.",
  "No replacing medical, hospice, palliative, psychological, family, or priestly support.",
  "No using karma or rebirth doctrine to blame the grieving or justify suffering.",
  "No fear-based guru, ritual, donation, or miracle claims around death.",
  "No declaring enlightenment or moksha from visions, signs, dreams, or dramatic experiences.",
];
