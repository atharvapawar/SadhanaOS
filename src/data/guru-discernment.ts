export type GuruPrinciple = {
  title: string;
  body: string;
};

export type TeacherType = {
  name: string;
  sanskrit: string;
  role: string;
  healthyFunction: string;
  limitation: string;
};

export type DiscernmentSign = {
  title: string;
  domain: "Integrity" | "Boundary" | "Lineage" | "Humility" | "Competence" | "Freedom";
  healthySign: string;
  redFlag: string;
  seekerResponse: string;
};

export type InitiationBoundary = {
  area: string;
  safeUnderstanding: string;
  teacherGuidedBoundary: string;
  doNotDo: string;
};

export type GuruProtocol = {
  title: string;
  when: string;
  steps: string[];
};

export const GURU_DISCERNMENT_PRINCIPLES: GuruPrinciple[] = [
  {
    title: "Reverence and discrimination must travel together",
    body:
      "Bhakti without viveka becomes dependency. Viveka without humility becomes arrogance. Guru discernment keeps the heart open while keeping perception clear.",
  },
  {
    title: "A teacher is proven by conduct over time",
    body:
      "Charisma, vocabulary, robes, mystical stories, or social media presence are not proof. Sadhana OS privileges steady ethics, humility, boundaries, and student welfare over performance.",
  },
  {
    title: "Transmission requires containment",
    body:
      "Advanced practices need more than information. They need readiness, lineage context, personal correction, and the teacher's willingness to slow the student down.",
  },
  {
    title: "No authority is above dharma",
    body:
      "A teacher who uses spiritual language to bypass consent, accountability, medical care, family support, or ordinary morality is no longer functioning as protection.",
  },
];

export const TEACHER_TYPES: TeacherType[] = [
  {
    name: "Upaguru",
    sanskrit: "Helpful Teacher / Incidental Guide",
    role: "A person, book, situation, or mentor who teaches something useful on one part of the path.",
    healthyFunction: "Can support learning, clarify basics, or inspire practice without demanding total surrender.",
    limitation: "An upaguru is not automatically qualified to give initiation, interpret every experience, or guide advanced subtle-body practice.",
  },
  {
    name: "Acharya",
    sanskrit: "Teacher of Conduct and Doctrine",
    role: "A disciplined teacher who can explain texts, conduct, method, and practice structure within a tradition.",
    healthyFunction: "Helps the seeker understand dharma, sequence, philosophy, and safe practice boundaries.",
    limitation: "Knowledge and teaching skill do not by themselves prove full realization or permission to cross personal boundaries.",
  },
  {
    name: "Guru",
    sanskrit: "Spiritual Guide",
    role: "A teacher who carries living guidance and can help the seeker move through deeper transformation with responsibility.",
    healthyFunction: "Clarifies the path, corrects ego, protects from premature practice, and points the seeker toward Self, dharma, humility, and freedom.",
    limitation: "The title must never become a shield against accountability, consent, transparency, or ethical conduct.",
  },
  {
    name: "Diksha Guru",
    sanskrit: "Initiating Teacher",
    role: "A qualified guide who gives initiation into a mantra, kriya, deity stream, or lineage practice when readiness is present.",
    healthyFunction: "Provides context, boundaries, correction, and responsibility for practices that should not be learned casually.",
    limitation: "Initiation is not status, secrecy entertainment, or spiritual ownership of the student.",
  },
  {
    name: "Sadguru",
    sanskrit: "True Realized Guide",
    role: "A rare teacher whose guidance flows from deep realization rather than performance, personality, or institution alone.",
    healthyFunction: "Dissolves confusion while strengthening freedom, responsibility, compassion, and direct awareness.",
    limitation: "The seeker should not project this status onto someone quickly because they feel bliss, awe, fear, or dependency around them.",
  },
];

export const DISCERNMENT_SIGNS: DiscernmentSign[] = [
  {
    title: "Questioning is allowed",
    domain: "Freedom",
    healthySign: "The teacher welcomes sincere questions, does not punish doubt, and helps the student mature in discrimination.",
    redFlag: "Questions are called ego, disobedience, low vibration, betrayal, or proof that the student is not ready.",
    seekerResponse: "Keep written notes, ask calmly, and observe whether the teacher becomes clearer or more controlling.",
  },
  {
    title: "Boundaries are explicit and clean",
    domain: "Boundary",
    healthySign: "Money, touch, private meetings, communication, and practice expectations are transparent and appropriate.",
    redFlag: "The teacher blurs touch, sex, money, secrecy, sleep, service, or obedience under the label of initiation or surrender.",
    seekerResponse: "Step back immediately from boundary confusion. Seek outside feedback before continuing.",
  },
  {
    title: "Lineage is traceable without intimidation",
    domain: "Lineage",
    healthySign: "The teacher can explain their training, sources, teachers, permissions, and limits without grandiosity.",
    redFlag: "They claim hidden exclusive authority, secret superiority, unverifiable powers, or that no one else can understand them.",
    seekerResponse: "Verify sources patiently. Do not confuse mystery with legitimacy.",
  },
  {
    title: "Power is used to protect, not possess",
    domain: "Integrity",
    healthySign: "Students become more grounded, ethical, free, capable, and connected to ordinary life.",
    redFlag: "Students become isolated, fearful, dependent, financially drained, sexually pressured, or unable to make ordinary decisions.",
    seekerResponse: "Name the effect honestly. A path that shrinks life while claiming liberation needs urgent reassessment.",
  },
  {
    title: "Humility survives praise",
    domain: "Humility",
    healthySign: "The teacher redirects attention toward practice, dharma, source texts, service, and the Divine/Self rather than personal worship.",
    redFlag: "The teacher requires special treatment, unquestioned devotion, status hierarchy, constant praise, or miracle stories as validation.",
    seekerResponse: "Watch what happens when praise decreases or correction is offered.",
  },
  {
    title: "Scope of practice is respected",
    domain: "Competence",
    healthySign: "The teacher knows when to refer to medical, psychological, legal, or trauma-qualified support.",
    redFlag: "They diagnose, prescribe, replace medicine, dismiss mental distress, or claim their method cures everything.",
    seekerResponse: "Use qualified care. Spiritual guidance should support health, not replace necessary support.",
  },
];

export const INITIATION_BOUNDARIES: InitiationBoundary[] = [
  {
    area: "Mantra and Diksha",
    safeUnderstanding: "Public mantra study, pronunciation, meaning, and devotional orientation can be learned safely.",
    teacherGuidedBoundary: "Lineage mantras, deity mantras, bija combinations, nyasa, and mantra-siddhi claims require qualified guidance.",
    doNotDo: "Do not collect secret mantras as trophies or accept initiation under pressure, fear, or payment manipulation.",
  },
  {
    area: "Kriya and Subtle-Body Practice",
    safeUnderstanding: "The map of prana, nadi, chakra, bandha, and mudra can be studied conceptually.",
    teacherGuidedBoundary: "Formal kriya, shakti chalana, mahabandha, mahamudra, mahavedha, and kundalini-oriented sequences require containment.",
    doNotDo: "Do not imitate inner kriya from videos, fragments, or a teacher who rushes intensity before lifestyle stability.",
  },
  {
    area: "Tantra and Ritual",
    safeUnderstanding: "Tantra can be studied as sacred method, mantra, yantra, ritual architecture, and subtle-body doctrine.",
    teacherGuidedBoundary: "Nyasa, deity activation, mandala worship, sexualized ritual claims, and secrecy-heavy ritual settings need extreme discernment.",
    doNotDo: "Do not accept sexual pressure, isolation, or boundary crossing as spiritual testing or liberation work.",
  },
  {
    area: "Siddhi and Experience Claims",
    safeUnderstanding: "Siddhi and vibhuti doctrine can be studied to prevent fascination and ego inflation.",
    teacherGuidedBoundary: "Interpreting unusual experiences, samyama, or claimed powers requires mature guidance and source-grounded caution.",
    doNotDo: "Do not follow someone because they claim powers, predict destiny, read minds, display energy, or promise awakening.",
  },
];

export const GURU_DISCERNMENT_PROTOCOLS: GuruProtocol[] = [
  {
    title: "The Slow Observation Protocol",
    when: "Use before committing deeply to any teacher, school, lineage, retreat, or initiation.",
    steps: [
      "Observe public teaching and private behavior over time.",
      "Notice whether students become freer, kinder, steadier, and more responsible.",
      "Check whether money, touch, secrecy, and authority are transparent.",
      "Read source texts so charisma does not replace tradition.",
      "Ask trusted outsiders to reflect what they see before entering deeper commitment.",
    ],
  },
  {
    title: "The Red-Flag Exit Protocol",
    when: "Use when fear, secrecy, sexual pressure, financial coercion, or isolation appears.",
    steps: [
      "Pause private contact and stop advanced practice instructions from that source.",
      "Do not debate inside a high-pressure setting; regain distance first.",
      "Tell one grounded person outside the group exactly what happened.",
      "Preserve messages, payments, and instructions if harm or coercion occurred.",
      "Seek qualified support when abuse, threat, or destabilization is present.",
    ],
  },
  {
    title: "The Healthy Student Protocol",
    when: "Use even with a good teacher so devotion remains mature.",
    steps: [
      "Keep yama, niyama, sleep, food, work, and relationships intact.",
      "Do not outsource conscience, medical decisions, finances, or relationships to a teacher.",
      "Ask whether practice is making you more truthful, humble, and serviceful.",
      "Hold reverence without fantasy; hold discernment without cynicism.",
      "Let the real test be integration in life, not intensity in the room.",
    ],
  },
];

export const GURU_SAFETY_MANTRA = [
  "Reverence without blindness.",
  "Discernment without cynicism.",
  "Devotion without dependency.",
  "Lineage without control.",
  "Guidance that returns me to dharma.",
];
