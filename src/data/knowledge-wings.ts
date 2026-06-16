export type WingTier = "Foundation" | "Intermediate" | "Advanced" | "Teacher-Guided";
export type WingDomain =
  | "Subtle Body"
  | "Mind Science"
  | "Sound & Mantra"
  | "Philosophy"
  | "Practice Support"
  | "Living Tradition";

export type KnowledgeWing = {
  id: string;
  num: number;
  title: string;
  sanskrit: string;
  domain: WingDomain;
  tier: WingTier;
  headline: string;
  essence: string;
  riverConnection: string;
  stageAnchors: number[];
  keyPrinciples: string[];
  safeEntry: string;
  advancedTerritory: string;
  safetyNote: string;
  crossLinks: string[];
  sigil: string;
};

export const KNOWLEDGE_WINGS: KnowledgeWing[] = [
  {
    id: "prana-vidya",
    num: 1,
    title: "Prana Vidya",
    sanskrit: "Science of the Life Force",
    domain: "Subtle Body",
    tier: "Intermediate",
    headline: "The breath is the outer edge of prana — prana is the inner edge of the mind.",
    essence:
      "Prana Vidya is the complete cartography of vital energy in the yogic system. It maps prana across the five vayus (directional movements), the nadi network, the kosha model, and the relationship between breath, thought, and consciousness. Understanding prana explains why pranayama works — and why it must be respected.",
    riverConnection:
      "Prana Vidya provides the theoretical foundation for Stages 7–11 (Body-Prana Stabilization). Without it, pranayama, bandha, mudra, and antar kriya remain mechanical. With it, the practitioner understands what they are refining and why the sequence matters.",
    stageAnchors: [7, 8, 9, 10, 11],
    keyPrinciples: [
      "Prana is not oxygen — it is the vital intelligence that animates the organism and underlies both breath and thought.",
      "The five vayus (Prana, Apana, Samana, Udana, Vyana) perform distinct functions. Imbalance in any vayu manifests as physical, mental, or energetic disturbance.",
      "The nadi network (72,000 channels by tradition) conducts pranic current. The three primary nadis — Ida, Pingala, Sushumna — are the axis of the entire pranic system.",
      "Pranayama does not create prana — it refines and directs existing pranic flow. This distinction prevents harmful over-efforting.",
      "Pranic depletion (prana kshaya) has real consequences: fatigue, mental instability, weakened immunity, and loss of meditative depth.",
      "The relationship between chitta (mind-substance) and prana is called chitta-prana samyoga — they are two aspects of one movement. Calm the breath, and the mind follows; still the mind, and the breath becomes subtle.",
    ],
    safeEntry:
      "Study the five vayus conceptually. Practice observing which vayu is active — notice whether energy moves down (apana dominant: grounded, eliminative), up (udana: expansive), sideways (vyana: scattered), inward to the navel (samana: digestive), or through the nostrils (prana: receptive). This observation costs nothing and builds real pranic intelligence.",
    advancedTerritory:
      "Advanced Prana Vidya includes deliberate pranic redirection through pranayama ratios, kumbhaka (retention), and the technology of prana-pratishtapana (pranic installation into objects, images, or spaces). These belong to traditional Tantra and are teacher-guided without exception.",
    safetyNote:
      "Pranic over-activation — through forced pranayama, extreme retention, or aggressive bandha without preparation — can destabilize the nervous system, produce anxiety, or create energetic imbalance. The tradition warns: prana follows attention. Bringing attention to prana without proper grounding first can amplify existing imbalances.",
    crossLinks: ["Pranamaya Kosha", "Nadi", "Vayu", "Pranayama", "Bandha", "Mudra", "Sushumna", "Ida", "Pingala"],
    sigil: "◈",
  },
  {
    id: "siddhi-map",
    num: 2,
    title: "Siddhi Map",
    sanskrit: "Yogic Powers — Territory and Safety",
    domain: "Practice Support",
    tier: "Advanced",
    headline: "Siddhis are real within the yogic system — and they are not the goal.",
    essence:
      "The Siddhi Map documents the traditional yogic powers described in Patanjali's Yoga Sutras (Chapter III), classical Hatha texts, and tantric literature. It presents them honestly — not suppressed, not sensationalized — within the safety framing the tradition itself insists on: siddhis are obstacles to liberation unless properly understood.",
    riverConnection:
      "Siddhis become accessible in the Interiorization arc (Stages 12–16), when samyama practice deepens. Patanjali explicitly warns that siddhis are allurements (upasarga) that can derail the practitioner. The Siddhi Map is a navigation tool, not a wish list.",
    stageAnchors: [14, 15, 16],
    keyPrinciples: [
      "Patanjali classifies siddhis as viksepa (obstacles) when pursued for their own sake, and as natural consequences of samyama depth when not grasped.",
      "The primary siddhis (vibhutis) described in YS III include: knowledge of past and future, strength of an elephant, clairvoyance, knowledge of another's mind, levitation, and the eight great siddhis of classical Hatha (anima, mahima, etc.).",
      "The tradition consistently teaches that grasping siddhis produces spiritual pride, diverts the practitioner from liberation, and can destabilize both the practitioner and those around them.",
      "Many apparent siddhi experiences arise from nervous system changes during deep practice and do not represent the classical siddhis. Discernment is essential.",
      "Genuine siddhis, according to tradition, arise as byproducts of purification — not through technique-seeking. The practitioner who practices for siddhis almost never develops them; the practitioner who transcends the desire for them may notice them arising naturally.",
    ],
    safeEntry:
      "Study the Yoga Sutras Chapter III — Vibhuti Pada — as philosophical knowledge. Understand what Patanjali describes, the warnings he includes, and the structure of samyama. This builds discernment without creating unhealthy fascination.",
    advancedTerritory:
      "Deliberate samyama practice aimed at specific siddhis belongs exclusively to teacher-guided sadhana within a proper lineage context. Outside that context, the practice is uncontained and potentially destabilizing.",
    safetyNote:
      "Practitioners who report siddhi experiences — especially dramatic ones like seeing auras, predicting events, or feeling kundalini fire — should bring these to a qualified teacher immediately. Genuine siddhis are rare. Psychic experiences during intense practice are more common and require careful discernment, not amplification.",
    crossLinks: ["Samyama", "Samadhi", "Dharana", "Dhyana", "Kaivalya", "Ahamkara", "Kundalini"],
    sigil: "◉",
  },
  {
    id: "guru-discernment",
    num: 3,
    title: "Guru Discernment",
    sanskrit: "Satsang Viveka — Testing Authentic Transmission",
    domain: "Living Tradition",
    tier: "Foundation",
    headline: "The guru-disciple relationship is the most powerful accelerator on the path — and the most dangerous in its absence of integrity.",
    essence:
      "Guru Discernment is the knowledge framework for finding, evaluating, and working with qualified teachers. It is one of the most practical and underrepresented subjects in modern yogic education. Both the power and the risk of the guru-disciple relationship require clear eyes before entering.",
    riverConnection:
      "The guru relationship becomes relevant at every stage but becomes critical in Stages 11–17 (inner practice, samadhi, integration). Teacher initiation safeguards practices that cannot be done safely alone. But the absence of proper discernment can create harm at any stage.",
    stageAnchors: [1, 2, 11, 15, 16, 17],
    keyPrinciples: [
      "A qualified teacher (sadguru) transmits from realized depth, not from personal charisma, business acumen, or social media presence.",
      "The tradition identifies three categories of 'teacher': upaguru (anyone who teaches something useful), guru (a qualified teacher in a lineage), and sadguru (a fully realized teacher). Most accessible teachers are upagurus at best.",
      "Warning signs of an unqualified or exploitative teacher: insistence on blind obedience, financial exploitation, sexual boundary violations, isolation from family or community, claims of exclusive access to truth, grandiosity, and suppression of questioning.",
      "Healthy teacher-student signs: encourages discernment, supports the student's own practice and life, has their own realized teacher, maintains ethical conduct consistently (not just in public), and accepts correction.",
      "In the absence of a realized teacher, the Sadhana Krama, the tradition's texts, and a grounded sangha (community) function as provisional guidance. This is not ideal — but it is safer than blind attachment to an unqualified teacher.",
      "The tradition's paradox: the guru is essential, and the seeker cannot fully evaluate the guru with the very mind the guru is meant to transform. This requires community cross-checking, time, and honest reflection.",
    ],
    safeEntry:
      "Before seeking a teacher, understand the tradition (read its primary texts), develop basic discernment through the Sadhana Krama's foundational stages, and build a community of fellow practitioners who can cross-check your perceptions. Haste in the guru search is itself a warning sign.",
    advancedTerritory:
      "Shaktipat (direct transmission of awakening energy from a realized teacher) is real in the tradition. It requires an exceptionally qualified transmitter and a properly prepared receiver. It is not available on demand from every teacher who claims to offer it.",
    safetyNote:
      "If a teacher asks for sexual favors, unconditional obedience, financial surrender, or isolation from your existing support network — leave immediately, regardless of reported credentials or charisma. This is not spiritual testing. It is exploitation.",
    crossLinks: ["Satsang", "Sampradaya", "Shaktipat", "Karma Yoga", "Viveka", "Shraddha"],
    sigil: "◎",
  },
  {
    id: "nada-yoga",
    num: 4,
    title: "Nada Yoga",
    sanskrit: "Union Through Sacred Sound",
    domain: "Sound & Mantra",
    tier: "Foundation",
    headline: "The universe did not emerge from nothing — it emerged from sound. Nada is that first vibration.",
    essence:
      "Nada Yoga is the yogic science of sound as a vehicle for inner transformation. It works through two streams: ahata nada (struck sounds — external music, chanting, instruments) and anahata nada (unstruck inner sound — the sound that arises in deep silence without external cause). Both are portals. The inner sound is the destination.",
    riverConnection:
      "Nada Yoga formally enters in Stage 12 (Nada Yoga & Laya), but it informs every stage where sound is used — mantra in Stage 2 (Tapas), OM in Stage 13 (Dharana), and the inner sound dissolving the mind in Stage 15 (Dhyana). It is one of the most accessible and powerful vertical paths.",
    stageAnchors: [2, 12, 13, 14, 15],
    keyPrinciples: [
      "Sound is vibration. Yogic science treats all of creation as a field of vibrational intelligence — what Western physics calls wave-particle duality, Yogic Science calls nada-brahman.",
      "The four levels of nada: Para (beyond hearing), Pashyanti (seeing sound), Madhyama (intermediate — felt but not heard), Vaikhari (spoken and heard). Practice moves from Vaikhari inward toward Para.",
      "Anahata nada — the inner sound — arises naturally in deep meditation. It can sound like bells, buzzing, ocean surf, a single tone, or silence that is somehow sound. It is not auditory hallucination; it is a recognized meditative phenomenon across traditions.",
      "Absorption in anahata nada (laya) is one of the fastest routes into meditation for practitioners whose mind resists standard dhyana objects. The sound continuously pulls attention inward.",
      "Classical Nada Yoga texts (Hatha Yoga Pradipika, Chapter IV) describe progressive stages of inner sound from early practice (faint sounds) to deep practice (the primordial OM).",
    ],
    safeEntry:
      "Begin with kirtan (devotional group chanting) or instrumental music listening in a contemplative mode. Then move to internal mantra repetition. Then, in quiet sitting, simply listen inward — not searching, just receiving whatever sound arises naturally. Resist narrating or naming what appears.",
    advancedTerritory:
      "Advanced Nada Yoga includes sustained practice with anahata nada as the sole meditation object until laya (dissolution) occurs — the mind absorbed entirely into sound until the sound and the one listening can no longer be distinguished. This is a profound meditative state and belongs to the later stages of practice.",
    safetyNote:
      "Tinnitus (ringing in the ears) is different from anahata nada. Tinnitus is a physical condition requiring medical evaluation. Anahata nada is subtle, changes character with meditative depth, and is accompanied by increasing stillness — not distress. Do not use meditative sound practice to mask a medical hearing condition.",
    crossLinks: ["Mantra", "OM", "Laya Yoga", "Dharana", "Dhyana", "Pratyahara", "Nada"],
    sigil: "〇",
  },
  {
    id: "mantra-science",
    num: 5,
    title: "Mantra Science",
    sanskrit: "Nada Brahma — Sound as Consciousness",
    domain: "Sound & Mantra",
    tier: "Foundation",
    headline: "Mantra is not prayer to something external. It is vibration restructuring the instrument from inside.",
    essence:
      "Mantra Science is the theoretical and practical framework for understanding how specific sound combinations affect the practitioner at physical, pranic, mental, and causal levels. It distinguishes between public mantras (accessible to all), initiatory mantras (requiring lineage transmission), and bija (seed syllable) mantras that are the sonic essence of specific conscious forces.",
    riverConnection:
      "Mantra enters in Stage 2 (Tapas) as purification technology and runs through the entire path. It is the practical implementation of Nada Yoga at the level of language and vibration. Every stage from 2 forward benefits from mantra support — especially Dharana (Stage 14) where mantra becomes the concentration object.",
    stageAnchors: [2, 4, 12, 13, 14],
    keyPrinciples: [
      "Mantras are not magical words — they are vibrational technologies. Their effect comes from sustained, correct repetition with understanding, not from wishful chanting.",
      "The four modes of mantra: Vaikhari (spoken aloud), Upamsu (whispered), Manasika (mental repetition), and Para (pure vibrational resonance beyond thought). Each level deepens the effect.",
      "OM (AUM) is the primary mantra — the sound that most closely approximates the Yoga Sutras' Ishvara-pranidha syllable. It is the sonic representation of consciousness itself according to the tradition.",
      "Bija mantras (seed syllables) like Aim, Hrim, Klim, Shrim, Krim, Hum are sonic concentrates of specific qualities or conscious forces. They are used in tantric sadhana and require proper initiation for most applications.",
      "Japa (mantra repetition) is the most accessible form of mantra practice. Even 15 minutes of sincere OM or Gayatri japa daily produces measurable calming effects and gradual purification of chitta.",
      "The tradition warns against mantra-hopping — collecting mantras from different teachers without depth in any one. A single mantra practiced consistently for years yields far more than many mantras practiced shallowly.",
    ],
    safeEntry:
      "Begin with OM japa — simple, universal, and accessible without initiation. Sit comfortably, eyes closed, and repeat OM either aloud (Vaikhari) or mentally (Manasika) with attention to the sound and its vibration. 108 repetitions (one mala) is a traditional unit. Feel — do not analyze.",
    advancedTerritory:
      "Tantric bija mantra initiation (diksha) from a qualified teacher unlocks the deeper vibrational potential of specific mantras. The tradition holds that an uninitiated bija mantra is like a seed planted without understanding the soil — some effect occurs, but the full potential is unrealized.",
    safetyNote:
      "Some practitioners experience emotional release or temporary agitation when beginning serious mantra practice. This is recognized in the tradition as chitta shudhi (purification of the mind-substance). It is typically self-limiting. If it becomes distressing or sustained, bring it to a teacher.",
    crossLinks: ["Nada", "Japa", "Tapas", "Dharana", "Bija", "OM", "Ishvara-Pranidhana", "Chitta"],
    sigil: "⊕",
  },
  {
    id: "kashmir-shaivism",
    num: 6,
    title: "Kashmir Shaivism",
    sanskrit: "Trika — Non-Dual Recognition",
    domain: "Philosophy",
    tier: "Intermediate",
    headline: "The world is not illusion to be escaped — it is Shiva's own vibrant self-recognition.",
    essence:
      "Kashmir Shaivism (Trika Shaivism) is one of the most sophisticated non-dual philosophical systems in human intellectual history. Unlike Advaita Vedanta's emphasis on the world as maya (illusion) to be transcended, Kashmir Shaivism posits that everything — including the apparent world, suffering, and multiplicity — is Shiva's (pure consciousness's) free self-expression and self-recognition (pratyabhijna). Liberation is not escape from the world but recognition of what was always already the case.",
    riverConnection:
      "Kashmir Shaivism provides the philosophical backbone for understanding Stage 16 (Samadhi), Stage 17 (Sacred Integration), and Stage 18 (Sahaja Karma Yoga). Its teaching that Sahaja (natural, effortless) is the destination — not a manufactured state — explains why the final stages of the Sadhana Krama return to ordinary life rather than formal renunciation.",
    stageAnchors: [16, 17, 18],
    keyPrinciples: [
      "Shiva-Shakti: Pure consciousness (Shiva) and its dynamic creative power (Shakti) are not two things but one reality in two aspects. The world arises from their eternal embrace.",
      "Pratyabhijna (recognition): Liberation is not achievement — it is recognition of what was never lost. The teaching of Abhinavagupta: 'You are already That. The path removes the obstruction to recognizing it.'",
      "Spanda (divine vibration): All of reality is pulsation of consciousness — expansion (unmesa) and contraction (nimesa). Spiritual practice is tuning into this pulse rather than creating something new.",
      "Anupaya (the path without technique): The highest teaching is that recognition can occur without a graduated path — in any moment, through any experience, by direct recognition. This does not make the graduated path useless — it makes it a door that opens onto recognition.",
      "The 36 tattvas of Kashmir Shaivism map the progressive descent of pure consciousness into apparent multiplicity — and the corresponding ascent through yogic practice.",
    ],
    safeEntry:
      "Read the Pratyabhijna Hridayam (The Heart of Recognition) by Kshemaraja — 20 sutras that are the most accessible entry into Trika philosophy. Read slowly, one sutra per day. Let it settle before analyzing. The Vijnanabhairava Tantra is also accessible: 112 dharana techniques as portals to recognition.",
    advancedTerritory:
      "The primary texts of Kashmir Shaivism — Abhinavagupta's Tantraloka, Malinivijayottara Tantra — are immense scholarly works requiring years of study and a qualified teacher in the lineage. The philosophical system itself, however, can be approached through secondary sources like Paul Muller-Ortega's work.",
    safetyNote:
      "Kashmir Shaivism's non-dual recognition teaching is sometimes misused to bypass ethical practice: 'Everything is Shiva, so nothing is wrong.' This is a perversion. The tradition is clear that pratyabhijna recognition produces spontaneous ethical refinement — not permission to cause harm.",
    crossLinks: ["Sahaja", "Samadhi", "Kundalini", "Shakti", "Tantra", "Viveka", "Kaivalya"],
    sigil: "⊗",
  },
  {
    id: "vedanta-foundations",
    num: 7,
    title: "Vedanta Foundations",
    sanskrit: "Tat Tvam Asi — That Thou Art",
    domain: "Philosophy",
    tier: "Foundation",
    headline: "The Upanishads are not religion. They are the direct investigation of consciousness by consciousness.",
    essence:
      "Vedanta — the end of the Vedas — is the philosophical teaching distilled from the Upanishads, systematized in the Brahmasutras, and made practically accessible in the Bhagavad Gita. It is not a belief system: it is the result of a sustained investigation into the nature of consciousness, the self, and the relationship between the individual (Atman) and the universal (Brahman). The mahavakyas (great sentences) of the Upanishads are not mantras — they are direct pointing.",
    riverConnection:
      "Vedanta provides the conceptual map for the entire Sadhana Krama. Stage 1 (Viveka) draws directly from Vedantic discrimination. The arc through Samadhi (Stage 16) to Sahaja Karma Yoga (Stage 18) maps precisely onto the Vedantic journey from bondage (bandha) to liberation (moksha).",
    stageAnchors: [1, 2, 16, 17, 18],
    keyPrinciples: [
      "The four mahavakyas: Prajnanam Brahma (Consciousness is Brahman), Aham Brahmasmi (I am Brahman), Tat Tvam Asi (That thou art), Ayam Atma Brahma (This Self is Brahman). These are not proclamations — they are inquiries.",
      "Vivartavada (apparent transformation): The world does not independently exist but appears within Brahman like a dream appears within the dreamer. The dreamer never becomes the dream.",
      "The three bodies: sthula (gross/physical), sukshma (subtle/energetic), karana (causal/bliss). Liberation means recognizing awareness as the witness of all three without identification.",
      "Sravana, Manana, Nididhyasana: Hearing the teaching, reflecting on it until doubt is removed, and contemplating it until the recognition is stable. This is Vedanta's methodological trinity.",
      "Jnana Yoga — the yoga of discrimination and direct inquiry — is not intellectual philosophy. It is the direct application of discriminative intelligence to the question: Who is aware?",
    ],
    safeEntry:
      "Begin with the Kena Upanishad and Isha Upanishad — the two shortest principal Upanishads. Read Shankara's commentary on Vivekachudamani (The Crest Jewel of Discrimination) for the practical application of Vedantic discernment. Swami Vivekananda's Jnana Yoga lectures are an accessible modern introduction.",
    advancedTerritory:
      "The Brahmasutras require commentary study under a qualified teacher. The Mandukya Upanishad with Gaudapada's Karika is the most technically demanding of the principal Upanishads and maps the four states of consciousness (waking, dreaming, deep sleep, turiya) onto the non-dual recognition.",
    safetyNote:
      "Vedantic teaching without the corresponding ethical purification (Stages 1–4 of the Sadhana Krama) can produce intellectual arrogance rather than genuine recognition. The tradition prescribes: sadhana chatushtaya (the four qualifications) — viveka, vairagya, sat-sampatti (six virtues), and mumukshutva (intense desire for liberation) — before serious Vedantic study.",
    crossLinks: ["Atman", "Brahman", "Viveka", "Vairagya", "Kaivalya", "Jnana", "Chitta", "Ahamkara"],
    sigil: "△",
  },
  {
    id: "ayurveda-bridge",
    num: 8,
    title: "Ayurveda Bridge",
    sanskrit: "Yogic Health as Sadhana Support",
    domain: "Practice Support",
    tier: "Foundation",
    headline: "Ayurveda is not yoga's medical appendix — it is the science of maintaining the instrument the path requires.",
    essence:
      "Ayurveda (the science of life) is Yoga's sister science — both emerging from the same Vedic root. Where Yoga is the technology of consciousness, Ayurveda is the technology of the biological instrument through which consciousness practices. Understanding basic Ayurvedic principles — prakriti (constitution), agni (digestive intelligence), ojas (vital essence), and the relationship between lifestyle and spiritual capacity — directly supports the Sadhana Krama.",
    riverConnection:
      "Shatkarma (Stage 6) and Asana (Stage 7) sit at the Ayurveda-Yoga intersection. But the Ayurvedic principles of diet, sleep, seasonal adjustment, and ojas conservation apply across every stage. The practitioner who understands their prakriti makes better practice decisions.",
    stageAnchors: [5, 6, 7, 8],
    keyPrinciples: [
      "Prakriti (constitutional type) — Vata (air/space), Pitta (fire/water), Kapha (earth/water) — determines how the practitioner responds to different practices. A Vata-dominant practitioner needs grounding; a Pitta-dominant needs cooling; Kapha needs activation.",
      "Agni (digestive fire) is not just physical digestion. Ayurveda extends agni to the digestion of experiences, emotions, and information. Low agni produces ama (toxins) at all levels.",
      "Ojas is the subtle essence of properly digested food, experience, and prana. It is the biological substrate of spiritual capacity. Ojas conservation — through sattvic diet, sleep, and moderation — directly enhances meditative depth.",
      "Tamas (heaviness), Rajas (agitation), Sattva (clarity) are the three gunas that Ayurveda and Yoga share. The goal of both systems is the cultivation of sattva as the optimal quality for both health and spiritual practice.",
      "Ritucharya (seasonal regimen) and dinacharya (daily regimen) are Ayurvedic tools for maintaining the instrument. Consistent morning sadhana supported by proper dinacharya is more effective than irregular intense practice.",
    ],
    safeEntry:
      "Learn your approximate Ayurvedic constitution (prakriti) through a basic questionnaire or qualified consultation. Adjust your practice accordingly: more grounding if Vata dominant, more cooling if Pitta dominant, more stimulating if Kapha dominant. Adopt a consistent dinacharya including early rising, oil self-massage (abhyanga), and sattvic diet as sadhana support.",
    advancedTerritory:
      "Panchakarma (the five Ayurvedic purification procedures) is the clinical arm of Ayurveda. Done properly with a qualified Ayurvedic physician, it can dramatically clear the instrument for deeper sadhana. Done improperly or self-administered, it is potentially harmful.",
    safetyNote:
      "Ayurvedic herbs and treatments require individualization — what supports one constitution depletes another. Self-prescribing based on internet research is not recommended. An Ayurvedic physician evaluates prakriti, vikriti (current imbalance), and context before recommending a protocol.",
    crossLinks: ["Ojas", "Sattva", "Tamas", "Rajas", "Shatkarma", "Asana", "Pranamaya Kosha"],
    sigil: "✦",
  },
  {
    id: "karma-dharma-science",
    num: 9,
    title: "Karma & Dharma Science",
    sanskrit: "The Law of Sacred Action",
    domain: "Mind Science",
    tier: "Foundation",
    headline: "Karma is not cosmic punishment. It is the law of how actions leave residue in the instrument.",
    essence:
      "Karma and Dharma are among the most misunderstood concepts from the yogic tradition. Karma Science examines how actions — physical, verbal, and mental — leave impressions (samskaras) in the chitta, how those samskaras generate future tendencies (vasanas), and how the cycle of karma is transcended not by good karma but by karma-free action (nishkama karma). Dharma — often translated as 'duty' or 'righteousness' — is the law of right relationship between the individual, the community, and the cosmos.",
    riverConnection:
      "Karma Science is the subtext of the entire Sadhana Krama from Stage 1 (Viveka — discrimination of karma from dharma) to Stage 18 (Sahaja Karma Yoga — action without karma residue). The Bhagavad Gita's teaching on nishkama karma (desireless action) is the engine of the final two stages.",
    stageAnchors: [1, 2, 3, 17, 18],
    keyPrinciples: [
      "Three types of karma: Sanchita (accumulated karma from all past actions), Prarabdha (the portion ripening in this life), Agami (karma being created now through present action). Only Agami karma can be directly influenced.",
      "Samskara-vasana-karma cycle: Actions create samskaras (impressions); samskaras generate vasanas (tendencies); vasanas drive future actions. Breaking this cycle requires not just good action but actionless action (nishkama karma).",
      "The Bhagavad Gita's resolution: 'Let right deeds be thy motive, not the fruit which comes from them.' Action performed without attachment to result does not generate binding karma.",
      "Dharma is contextual — what is dharma for a warrior differs from what is dharma for a teacher, a parent, or a renunciant. The Gita does not impose a single dharma but insists on the sacred seriousness of one's own dharma (svadharma).",
      "The tradition's radical claim: Even good karma is still karma — it binds as much as bad karma. Liberation requires transcending the karma-generating mechanism entirely, not accumulating more positive karma.",
    ],
    safeEntry:
      "Practice karma inquiry: for one week, notice the quality of your motivation behind each significant action. Ask: am I acting from desire for outcome, fear of consequence, or genuine rightness? This builds the discriminative intelligence that Karma Yoga requires.",
    advancedTerritory:
      "The Yoga Vasishtha contains some of the most sophisticated karma teachings in the tradition — particularly regarding the mechanics of prarabdha karma and how the jivanmukta (liberated while alive) exhausts it without generating new binding karma.",
    safetyNote:
      "Karma fatalism — the idea that all suffering is 'deserved' based on past karma — is a perversion of the teaching and has been used to justify social cruelty. The tradition is clear: karma explains tendencies, not fixed destiny. Effort, grace, and dharmic action can modify even seemingly fixed karma.",
    crossLinks: ["Samskara", "Vasana", "Chitta", "Viveka", "Karma Yoga", "Dharma", "Nishkama Karma"],
    sigil: "⊙",
  },
  {
    id: "yoga-nidra-dream",
    num: 10,
    title: "Yoga Nidra & Dream Yoga",
    sanskrit: "Consciousness in the Threshold States",
    domain: "Practice Support",
    tier: "Intermediate",
    headline: "Sleep is not the absence of consciousness — it is consciousness in a different mode.",
    essence:
      "Yoga Nidra (yogic sleep) and Dream Yoga are the practices that extend consciousness into the threshold states between waking and sleeping. Yoga Nidra uses the hypnagogic threshold (between waking and sleep) as a laboratory for expanding awareness. Dream Yoga — a more advanced practice from the Tibetan tradition's interface with Yogic Science — extends awareness into the dream state and sleep itself.",
    riverConnection:
      "Yoga Nidra as a formal practice maps onto Stage 11 (Antar Kriya) and Stage 12 (Nada Yoga & Laya). The deeper understanding of the three states of consciousness (waking, dreaming, deep sleep) is foundational for the Mandukya Upanishad's teaching on Turiya (the fourth state) — the backdrop of Stage 16 (Samadhi).",
    stageAnchors: [11, 12, 15, 16],
    keyPrinciples: [
      "The four states of consciousness: Jagrat (waking), Svapna (dream), Sushupti (deep sleep), Turiya (the witnessing awareness that underlies all three). Yoga Nidra is the practice of exploring this structure directly.",
      "Yoga Nidra uses the rotation of awareness through the body (nyasa), paired with sankalpa (conscious intention/resolve) implanted at the threshold of sleep, where the gate between conscious and unconscious is open.",
      "The hypnagogic state (between waking and sleep) is neurologically different from both states and more malleable to conscious intention. This is why sankalpa in Yoga Nidra is considered particularly potent.",
      "Pratyahara (Stage 13) — the withdrawal of the senses — is naturally occurring in Yoga Nidra. The practice provides a systematic, reproducible pathway into the sensory withdrawal that is otherwise effortful.",
      "Dream lucidity (knowing one is dreaming within the dream) is the entry point for Dream Yoga. It is not an end in itself but a doorway into more subtle awareness of the mechanics of mind.",
    ],
    safeEntry:
      "Practice a standard 20-30 minute guided Yoga Nidra daily, ideally between 4–6 AM (Brahma muhurta) or before sleep. The rotation of awareness combined with conscious relaxation is accessible without any special preparation. Keep your sankalpa simple, positive, and consistent for at least 40 days.",
    advancedTerritory:
      "Tibetan Dream Yoga (from the Bon and Tibetan Buddhist traditions, closely related to tantric Yogic Science) involves deliberate stabilization of dream awareness and the recognition of the dream state's nature as mind. It requires preparatory practices (preliminaries) and teacher guidance.",
    safetyNote:
      "Some practitioners experience sleep paralysis during threshold state practices. This is a recognized neurological phenomenon (the body's natural protection against acting out dreams) and is typically benign. If it becomes distressing, reduce practice frequency and consult a teacher. Yoga Nidra is not a replacement for adequate sleep.",
    crossLinks: ["Pratyahara", "Samskara", "Sankalpa", "Chitta", "Turiya", "Antar Kriya", "Samadhi"],
    sigil: "◑",
  },
  {
    id: "sacred-texts-navigation",
    num: 11,
    title: "Sacred Texts Navigation",
    sanskrit: "Shastra Marga — The Map of Primary Sources",
    domain: "Living Tradition",
    tier: "Foundation",
    headline: "The tradition is not one book — it is a vast library. Knowing where you are in it prevents confusion.",
    essence:
      "Sacred Texts Navigation provides a structured map of the primary sources of Yogic Science — from the Vedas through the Upanishads, the Bhagavad Gita, Patanjali's Yoga Sutras, Hatha Yoga texts, Tantric source texts, and the commentarial tradition. It prevents the common error of treating secondary sources as primary, popular interpretations as traditional, and modern re-imaginings as classical.",
    riverConnection:
      "Sacred text study informs every stage of the Sadhana Krama. Stage 1 (Viveka) requires knowing which sources have authority. The doctrine quotes throughout the stages draw from primary texts. Understanding the map prevents both fundamentalism and rootless eclecticism.",
    stageAnchors: [1, 2, 3, 4],
    keyPrinciples: [
      "The four Vedas (Rig, Yajur, Sama, Atharva) are the foundational revelation — not for literal reading but as the source from which all subsequent teaching emerges.",
      "The 13 principal Upanishads are the direct investigation of consciousness. Isha, Kena, Katha, Prasna, Mundaka, Mandukya, Taittiriya, Aitareya, Chandogya, Brihadaranyaka, Shvetashvatara, Kaushitaki, Maitrayaniya.",
      "The Bhagavad Gita is the most accessible primary text — a condensed synthesis of karma yoga, jnana yoga, bhakti yoga, and raja yoga in 700 verses. It is the practitioner's handbook for engaged spiritual life.",
      "Patanjali's Yoga Sutras (196 aphorisms) is the systematic science of mind and consciousness. Its four chapters map the problem (chitta vritti), the solution (nirodha), the powers (vibhuti), and the goal (kaivalya).",
      "Primary Hatha Yoga texts: Hatha Yoga Pradipika (Swatmarama), Gheranda Samhita, Shiva Samhita — the technical manuals for the body-prana stabilization arc.",
      "Tantric primary texts (for advanced study): Vijnanabhairava Tantra, Tantraloka (Abhinavagupta), Shiva Sutras — the non-dual recognition teachings.",
    ],
    safeEntry:
      "Begin with the Bhagavad Gita (any translation with commentary — Swami Dayananda's is comprehensive and accessible). Then the Yoga Sutras with commentary (Swami Satchidananda or Georg Feuerstein). These two texts provide 90% of the conceptual framework needed for the Sadhana Krama.",
    advancedTerritory:
      "The Brahmasutras, Upanishadic commentaries of Shankara, and the Tantric literature require either a qualified teacher or years of dedicated study. Approaching them without preparation produces misunderstanding more reliably than insight.",
    safetyNote:
      "Popular books and social media teachings that claim to transmit 'the ancient wisdom' are often distant from their claimed sources. Primary texts, while challenging, are the only true check. Reading a primary text — even with some confusion — is more reliable than reading a confident popularization of it.",
    crossLinks: ["Viveka", "Yoga Sutras", "Bhagavad Gita", "Upanishads", "Shraddha", "Sampradaya"],
    sigil: "☰",
  },
  {
    id: "liberation-pathways",
    num: 12,
    title: "Liberation Pathways",
    sanskrit: "Marga Viveka — The Four Great Paths",
    domain: "Philosophy",
    tier: "Foundation",
    headline: "There is not one path — there are four gates into the same citadel. Most practitioners enter through several.",
    essence:
      "Liberation Pathways presents the four classical yogas — Karma (action), Jnana (wisdom), Bhakti (devotion), and Raja (systematic science of mind) — as four distinct but complementary approaches to the same goal. Swami Vivekananda's synthesis, drawn from the Bhagavad Gita and the Upanishads, remains the clearest map: each path is complete in itself but most practitioners are served by weaving them according to temperament and stage.",
    riverConnection:
      "The Sadhana Krama follows the Raja Yoga spine (Patanjali's eight limbs) while integrating Karma Yoga ethics, Bhakti's heart orientation, and Jnana's discriminative intelligence throughout. Understanding which of the four paths is currently most alive in the practitioner helps them navigate the stages with intelligence rather than effort.",
    stageAnchors: [1, 2, 3, 17, 18],
    keyPrinciples: [
      "Karma Yoga: Liberation through action performed without ego-attachment to fruit. The Bhagavad Gita's central teaching. Practical, worldly, and accessible to everyone regardless of temperament.",
      "Jnana Yoga: Liberation through discriminative wisdom — distinguishing the real (Atman/Brahman) from the unreal (transient phenomena). Requires viveka (discrimination) and vairagya (dispassion) as prerequisites.",
      "Bhakti Yoga: Liberation through the complete offering of the heart to the Divine. Dissolves the separate self through love rather than inquiry. Narada Bhakti Sutras is its primary compact text.",
      "Raja Yoga: Liberation through the systematic science of mind — Patanjali's Ashtanga Yoga. The most methodical path — maps every step from ethical foundation to samadhi.",
      "The paths are not competing — they address different aspects of the same human instrument: hands (Karma), intellect (Jnana), heart (Bhakti), and the whole instrument as laboratory (Raja). Mature practice integrates all four.",
    ],
    safeEntry:
      "Identify your dominant temperament: Are you primarily intellectual? Emotional? Active? Scientific-methodical? Let this guide which path receives most emphasis — while maintaining at least a thread of all four. Vivekananda's Raja Yoga, Karma Yoga, Jnana Yoga, and Bhakti Yoga are the accessible entry texts for each path.",
    advancedTerritory:
      "The synthesis of all four paths in a single life of practice — what Aurobindo called Integral Yoga — represents the most complete approach. It is not for beginners but is the direction that matures practice naturally takes.",
    safetyNote:
      "Exclusive emphasis on one path to the complete neglect of others creates imbalance. A purely intellectual Jnana approach without Bhakti's humility can produce arrogance. A purely devotional Bhakti approach without Jnana's discrimination can produce fanaticism. The tradition knows this and warns against it.",
    crossLinks: ["Karma Yoga", "Viveka", "Vairagya", "Shraddha", "Samadhi", "Bhakti", "Jnana"],
    sigil: "✧",
  },
  {
    id: "inner-sanctuary",
    num: 13,
    title: "Inner Sanctuary Design",
    sanskrit: "Sadhana Kshatra — The Practice Space",
    domain: "Practice Support",
    tier: "Foundation",
    headline: "The outer space is a mirror of the inner space — and changes the inner space in return.",
    essence:
      "Inner Sanctuary Design is the science of creating a physical practice environment that supports and accelerates sadhana. It draws from the Vastu Shastra (Vedic architecture/placement science), traditional ashram design, and contemporary understanding of how environment affects the nervous system, attention, and meditative depth. The principle: the outer sanctuary is created once; it then serves the inner sanctuary every session.",
    riverConnection:
      "While no stage explicitly prescribes sanctuary design, the quality of every stage's practice is influenced by the practice environment. A dedicated, clean, sacred space reduces the activation energy required to enter practice and gradually accumulates a quality of prana that supports depth.",
    stageAnchors: [1, 6, 7, 13],
    keyPrinciples: [
      "Dedicated space creates a conditioned response — the nervous system begins to enter a practice-ready state on entering the space. This is not superstition; it is the same mechanism used in habit formation.",
      "The four traditional elements of a sadhana space: light (natural or candle), a facing direction (east for morning practice), a stable seat at the appropriate height, and either silence or controlled sound (mantra, music).",
      "Cleanliness is sattva made visible. The tradition insists on a clean practice space not from ritual compulsion but because visible disorder activates rajasic patterns in the mind-instrument.",
      "An altar (whether simple or elaborate) functions as an outer representation of the inner aspiration — a physical anchor for what the practice is for. It need not involve religious imagery; it can simply be a beautiful, intentional arrangement.",
      "Technology contamination: phones, screens, and notifications in the practice space disrupt the quality of collected attention. The practice space is the one location where the practitioner is sovereign over their attention.",
    ],
    safeEntry:
      "Choose one corner of a room — even small — as your dedicated practice space. Keep it clean. Place a seat, a candle or lamp, and one meaningful object. Practice there consistently for 40 days. Notice the gradual accumulation of quality in that space and in the quality of practice that occurs there.",
    advancedTerritory:
      "Traditional sadhana spaces — cave, riverbank, forest clearing, temple precinct — are understood in the tradition to carry pranic qualities accumulated over years or centuries of practice. Visiting such spaces, even briefly, can have a measurable effect on meditative depth. This is the rationale for pilgrimage.",
    safetyNote:
      "The practice space should not become an avoidance mechanism — practicing only when conditions are 'perfect' is a form of procrastination. The tradition says: establish ideal conditions first, then practice even when those conditions are imperfect. Consistency outweighs perfection.",
    crossLinks: ["Sattva", "Tapas", "Shatkarma", "Pratyahara", "Dharana", "Ojas"],
    sigil: "⬡",
  },
  {
    id: "yantra-sacred-geometry",
    num: 14,
    title: "Yantra & Sacred Geometry",
    sanskrit: "Yantra Vidya — Visual Map of Consciousness",
    domain: "Subtle Body",
    tier: "Advanced",
    headline: "A yantra is not a symbol of a deity — it is a sonic form made visible.",
    essence:
      "Yantra Vidya is the science of sacred geometric diagrams as both meditation objects and maps of consciousness. Yantras are not artistic decorations — they are precise geometric constructions that, according to the tradition, represent the sonic (mantra) and subtle-body structure of specific conscious forces in visual form. The Sri Yantra, for example, is the geometric representation of the entire creation-dissolution cycle within the non-dual framework of Kashmir Shaivism and Tantric Shaktism.",
    riverConnection:
      "Yantra enters practice at the level of Dharana (Stage 14) as a visual concentration object. The Sri Yantra is considered by the tradition to be the most complete single dharana support available — containing within its geometry the entire map of consciousness that the Sadhana Krama traverses.",
    stageAnchors: [13, 14, 15],
    keyPrinciples: [
      "A yantra is a mantra in geometric form. Each geometric element — triangle, lotus petal, circle, square — corresponds to a sonic quality, an elemental force, and a level of consciousness.",
      "The Sri Yantra (Shri Chakra) consists of nine interlocking triangles — four pointing upward (Shiva/consciousness) and five pointing downward (Shakti/energy) — surrounded by lotus rings and a square outer boundary (bhupura). Its total geometry encodes the relationship between consciousness and creation.",
      "Trataka (steady gazing) on a yantra as a dharana object produces rapid internalization of attention. The visual complexity gradually stills visual thinking — the mind cannot analyze what it cannot fully grasp, so it settles into the form.",
      "Traditional yantra practice involves both external trataka (gazing on the physical yantra) and internal visualization (constructing the yantra within the inner visual field with eyes closed).",
      "The tradition holds that a yantra must be properly consecrated (prana-pratishthita) for its full function — this is a temple or teacher-administered process. A yantra used without consecration functions as a meditation support but not as a fully activated instrument.",
    ],
    safeEntry:
      "Use a clean, properly proportioned Sri Yantra image (many are freely available from reputable sources) as a trataka object. Place it at eye level, one to three feet away. Gaze at the central bindu (point) for 5–10 minutes. When the gaze wavers, return. Notice whether the visual field and the mental field respond in parallel.",
    advancedTerritory:
      "Advanced yantra practice within the Shakta tantric tradition involves internal construction of increasingly complex yantras in visualization — ultimately reconstructing the entire Sri Yantra internally and 'entering' its geometry through samyama. This belongs to initiated tantric practice with a qualified teacher.",
    safetyNote:
      "Extended trataka (more than 20–30 minutes per session without breaks) can strain the eyes and produce visual phenomena that are not meditative in nature. Begin with short sessions. If vision-related symptoms appear (afterimages that persist, eye pain, headaches), reduce the duration and consult an eye health professional.",
    crossLinks: ["Dharana", "Mantra", "Tantra", "Shakti", "Trataka", "Samyama", "Pratyahara"],
    sigil: "⬟",
  },

  {
    id: "daily-integrated-sadhana",
    num: 15,
    title: "Daily Integrated Sadhana",
    sanskrit: "Nitya Sadhana Krama — Practice Session Architecture",
    domain: "Practice Support",
    tier: "Foundation",
    headline: "The 18-stage river is the map; daily sadhana is how the map becomes life.",
    essence:
      "Daily Integrated Sadhana translates the master roadmap into a balanced daily sequence. It keeps practice grounded: intention before method, ethics before energy, body before breath, breath before inner absorption, and integration after meditation. It prevents the common mistake of collecting advanced techniques while daily life remains rajasic and unstable.",
    riverConnection:
      "This wing sits beside the whole river. It turns the 18 stages into a practical session order without replacing the roadmap: sankalpa, yama-niyama reflection, simple cleansing, sukshma vyayama, asana, shavasana, breath awareness, nadi shodhana, gentle mantra, pratyahara, dharana, dhyana, gratitude, and karma yoga through the day.",
    stageAnchors: [1, 3, 4, 5, 6, 7, 8, 12, 13, 14, 15, 18],
    keyPrinciples: [
      "Sankalpa comes before practice so technique is guided by sacred intention rather than restlessness, ambition, or curiosity.",
      "Yama-niyama reflection keeps the practice ethical; otherwise stronger breath or energy work can strengthen the same ego that practice is meant to purify.",
      "Shavasana is not optional decoration after asana; it is the nervous-system bridge between physical movement and subtle practice.",
      "The safest daily breath core is natural breath awareness, nadi shodhana, and bhramari or gentle ujjayi only when suitable.",
      "A session is incomplete until its quality is carried into speech, food, work, service, devotion, and self-study.",
    ],
    safeEntry:
      "Begin with 5 minutes of sankalpa and yama-niyama reflection, 15–25 minutes of steady asana, 5 minutes of shavasana, 8–12 minutes of gentle nadi shodhana or bhramari, and 10 minutes of mantra or breath-based meditation. End with gratitude and one karma-yoga intention for the day.",
    advancedTerritory:
      "Long kumbhaka, strong bandha, advanced mudra, formal kriya, chakra activation, kundalini-oriented work, and extended internal retention do not belong in the general daily template. They require readiness, personal correction, and teacher guidance.",
    safetyNote:
      "Daily practice should leave the practitioner clearer, steadier, humbler, and more functional. If practice creates breath distress, panic, pressure in the head, insomnia, dissociation, grandiosity, or inability to function, reduce intensity and seek qualified support.",
    crossLinks: ["Sankalpa", "Yama", "Niyama", "Shavasana", "Nadi Shodhana", "Bhramari", "Mantra", "Karma Yoga"],
    sigil: "☉",
  },
  {
    id: "prescription-engine",
    num: 26,
    title: "Prescription Engine",
    sanskrit: "Viniyoga-Buddhi — Practice Allocation",
    domain: "Practice Support",
    tier: "Foundation",
    headline: "Diagnosis becomes transformation only when it is translated into the next correct practice.",
    essence:
      "The Prescription Engine converts diagnostic clarity into action. It selects the next correct practice family, sets dose and sequence, names what to avoid, and keeps the practitioner inside the minimum effective dose that actually changes the inner state.",
    riverConnection:
      "This wing bridges Human Architecture, Diagnostic Engine, and Practice Builder. It ensures that state-reading becomes practice-selection rather than remaining an interesting map without consequence.",
    stageAnchors: [2, 3, 4, 5, 7, 8, 12, 14, 15, 17, 18],
    keyPrinciples: [
      "Prescribe for the bottleneck, not for the fantasy of the desired stage.",
      "Use the smallest practice load that reliably changes the dominant condition.",
      "Sequence before intensity: body and prana must support mind work before subtle intensifiers appear.",
      "Any prescription should include dosage, contraindications, and review cycle.",
      "If integration weakens, return to karma yoga, humility, and ordinary life.",
    ],
    safeEntry:
      "Read this wing as a map for practice selection. Ask what the current obstruction is, what layer is immature, and which practice family actually addresses that layer.",
    advancedTerritory:
      "Advanced prescription systems may be embedded in lineage-specific coaching, but public Sadhana OS keeps the model conceptual and safety-gated rather than providing private initiation instructions.",
    safetyNote:
      "Do not use diagnostic language to justify over-practicing, chasing states, or skipping the foundation. The prescription layer exists to prevent that exact failure.",
    crossLinks: ["Guna", "Kosha", "Granthi", "Ego", "Witness", "Minimum Effective Dose", "Karma Yoga", "Practice Builder"],
    sigil: "⚙",
  },
  {
    id: "adhikara-readiness",
    num: 16,
    title: "Adhikara & Readiness",
    sanskrit: "Adhikara Krama — Capacity Before Technique",
    domain: "Practice Support",
    tier: "Foundation",
    headline: "The right practice at the wrong time becomes the wrong practice.",
    essence:
      "Adhikara means readiness, capacity, and rightful eligibility. This wing protects the seeker from premature intensity. It asks: is the body stable, is sleep steady, is the mind grounded, is ethical life improving, is breath smooth, is guidance available? Practice becomes powerful only when matched to the vessel.",
    riverConnection:
      "Readiness connects every stage to the next. A seeker who has not stabilized lifestyle should not jump to pranayama intensity; a seeker without breath stability should not force bandha; a seeker without humility should not enter siddhi or tantra fascination.",
    stageAnchors: [1, 3, 4, 5, 7, 8, 9, 10, 11, 16],
    keyPrinciples: [
      "New seekers need right view, ethics, food, sleep, movement, and gentle breath before advanced technique.",
      "Body-ready means asana can be practiced without aggression, pain-chasing, or performance identity.",
      "Breath-ready means the breath can remain smooth and relaxed without strain, dizziness, or panic.",
      "Mind-ready means attention can stay present without becoming obsessive, dissociated, or grandiose.",
      "Teacher-guided readiness begins where public instruction ends: strong kumbhaka, bandha-mudra integration, formal kriya, kundalini work, and protected mantra practice.",
    ],
    safeEntry:
      "Use a simple readiness self-check before each session: sleep, digestion, emotional state, breath ease, body pain, motivation, and available support. If two or more are unstable, simplify practice instead of increasing intensity.",
    advancedTerritory:
      "Advanced readiness assessment belongs to qualified teachers who can observe posture, breath, mental steadiness, lifestyle, devotional maturity, and the practitioner's response after practice over time.",
    safetyNote:
      "Curiosity is not readiness. A powerful method does not become safe because it is traditional. Sadhana OS treats readiness as a sacred protection, not a limitation.",
    crossLinks: ["Adhikara", "Tapas", "Brahmacharya", "Pranayama", "Bandha", "Mudra", "Diksha", "Teacher Guidance"],
    sigil: "◇",
  },
  {
    id: "experience-map",
    num: 17,
    title: "Spiritual Experiences Map",
    sanskrit: "Anubhava Viveka — Discernment of Experience",
    domain: "Mind Science",
    tier: "Intermediate",
    headline: "Experiences can encourage the seeker, but they do not prove realization.",
    essence:
      "The Spiritual Experiences Map distinguishes calmness, heat, tremor, inner sound, inner light, bliss, void, visions, witness state, absorption, samadhi, and sahaja living awareness. It helps seekers avoid confusing temporary states with liberation and helps them notice when an experience needs grounding rather than amplification.",
    riverConnection:
      "Experience becomes especially relevant from Pratyahara through Samadhi, but experiences can appear earlier during pranayama, mantra, or deep emotional purification. This wing gives the practitioner language without encouraging chase.",
    stageAnchors: [8, 12, 13, 14, 15, 16, 17],
    keyPrinciples: [
      "Calmness is valuable, but calmness is not moksha; it is a sattvic condition that supports insight.",
      "Inner light, sound, heat, tremor, or bliss may arise from practice, nervous-system change, imagination, devotion, or pranic movement; interpretation must be humble.",
      "The witness state is deeper than ordinary experience because it reveals that changing states are known, but even witness-recognition must stabilize in life.",
      "Void states can be peaceful or destabilizing; they require grounding and discrimination, not dramatic claims.",
      "Sahaja is tested by ordinary conduct: speech, humility, responsibility, non-clinging, compassion, and steadiness under life pressure.",
    ],
    safeEntry:
      "After meditation, journal only three things: what appeared, how the body-mind responded, and whether the practice made daily life clearer and kinder. Do not build identity around the experience.",
    advancedTerritory:
      "Persistent visions, intense energy surges, loss of ordinary functioning, grand spiritual certainty, or powerful inner voices require qualified teacher or clinical support depending on severity.",
    safetyNote:
      "Stop intensifying practice if experiences produce panic, insomnia, dissociation, mania-like excitement, pressure in the head, or inability to perform ordinary duties. Grounding is spiritual intelligence.",
    crossLinks: ["Anubhava", "Sakshi", "Dhyana", "Samadhi", "Sahaja", "Nada", "Vairagya"],
    sigil: "◌",
  },
  {
    id: "antaraya-obstacles",
    num: 18,
    title: "Obstacles on the Path",
    sanskrit: "Antaraya Map — The Nine Disruptions",
    domain: "Mind Science",
    tier: "Foundation",
    headline: "The path is not blocked by lack of exotic technique; it is usually blocked by unexamined obstacles.",
    essence:
      "The Antaraya Map brings Patanjali's nine obstacles into modern seeker language: illness, dullness, doubt, carelessness, laziness, overindulgence, false perception, inability to reach a stage, and instability after reaching it. It turns failure into diagnosis and diagnosis into wise adjustment.",
    riverConnection:
      "This wing belongs across the entire river, especially when a seeker repeatedly starts, stops, over-practices, chases novelty, or mistakes confusion for depth. The map prevents self-blame and encourages precise correction.",
    stageAnchors: [1, 3, 4, 5, 7, 8, 14, 15],
    keyPrinciples: [
      "Vyadhi reminds the practitioner that illness and body imbalance change what practice is appropriate.",
      "Styana and alasya distinguish mental dullness from simple laziness; both need different remedies.",
      "Samshaya becomes destructive when doubt never turns into inquiry, study, or tested practice.",
      "Bhranti-darshana is false seeing: mistaking fantasy, ideology, or spiritual identity for truth.",
      "Anavasthitatva is extremely common: the practitioner touches a higher state but cannot stabilize it in life.",
    ],
    safeEntry:
      "When practice collapses, identify the active obstacle instead of forcing harder. Then reduce the practice to one correcting action: rest, study, consistency, ethical repair, simpler breath, or teacher consultation.",
    advancedTerritory:
      "Subtle obstacles appear even after deep meditation: attachment to purity, refined pride, teacher-comparison, siddhi fascination, and identity as an advanced practitioner.",
    safetyNote:
      "Obstacles are not proof of failure. They are diagnostic signals. But if illness, trauma response, panic, depression-like withdrawal, or disorientation dominates, spiritual framing should not replace appropriate medical or mental-health support.",
    crossLinks: ["Antaraya", "Abhyasa", "Vairagya", "Buddhi", "Viveka", "Tapas", "Samskara"],
    sigil: "⌁",
  },
  {
    id: "death-liberation",
    num: 19,
    title: "Death, Prana Exit & Liberation",
    sanskrit: "Anta Smriti Vidya — Final Remembrance",
    domain: "Philosophy",
    tier: "Advanced",
    headline: "The yogic view of death is not fear; it is the final test of identity, prana, and remembrance.",
    essence:
      "This wing presents traditional teachings on jiva, sukshma sharira, karma, prana withdrawal, udana vayu, brahmarandhra, bodily gates, loka, rebirth, and moksha. It frames them as doctrine and contemplation, not prediction or fear-based spirituality.",
    riverConnection:
      "Stages 1, 2, 15, 16, 17, and 18 all point here: if the Self is not the body-mind, what is death? If prana and mind are refined in life, how does remembrance mature at the end of life?",
    stageAnchors: [1, 2, 12, 15, 16, 17, 18],
    keyPrinciples: [
      "Traditional yoga distinguishes the physical body from the subtle body and causal impressions, but Sadhana OS presents this as metaphysical doctrine, not measurable medical fact.",
      "Udana vayu is associated with upward movement, speech, will, and transition; it becomes important in teachings on death and final remembrance.",
      "Anta smriti means the final orientation of consciousness; daily remembrance prepares the mind long before death arrives.",
      "Brahmarandhra and the bodily gates belong to traditional subtle-body doctrine and must not become fantasy anatomy.",
      "Moksha is not a location after death; it is freedom from misidentification, whether discussed as liberation while living or final release.",
    ],
    safeEntry:
      "Contemplate impermanence gently: body changes, roles change, emotions change, thoughts change; what knows the changing? Let this increase gratitude and dharma rather than fear.",
    advancedTerritory:
      "Conscious dying practices, prana exit doctrine, and deathbed mantra instruction belong to lineage, family, and qualified spiritual guidance. Sadhana OS gives map literacy, not ritual authority.",
    safetyNote:
      "This content must never be used to predict someone's afterlife, pressure a dying person, or replace medical/palliative care. The correct tone is reverence, humility, and support.",
    crossLinks: ["Jiva", "Sukshma Sharira", "Udana", "Brahmarandhra", "Loka", "Moksha", "Atman", "Anta Smriti"],
    sigil: "☾",
  },
  {
    id: "do-not-do",
    num: 20,
    title: "Do-Not-Do Safety Temple",
    sanskrit: "Raksha Mandala — The Protective Boundary",
    domain: "Practice Support",
    tier: "Foundation",
    headline: "A mature path protects the seeker from the practices they are not ready to carry.",
    essence:
      "The Do-Not-Do Safety Temple gathers clear protective boundaries: do not force breath retention, do not chase kundalini activation, do not imitate advanced kriya from videos, do not attempt strong shatkarma from reading, do not treat siddhis as the goal, and do not abandon medical care.",
    riverConnection:
      "This wing protects Stages 6 through 16, where practice becomes powerful enough to help or harm depending on readiness. It also protects Stage 18 from spiritual bypassing: realization must make life more responsible, not reckless.",
    stageAnchors: [6, 8, 9, 10, 11, 12, 16, 18],
    keyPrinciples: [
      "Do not force kumbhaka or measure spirituality by breath-holding time.",
      "Do not attempt khechari, vajroli, mahavedha, shakti chalana, or formal kriya from internet instructions.",
      "Do not chase kundalini, chakra activation, visions, siddhis, or special identity.",
      "Do not continue intense practice during panic, insomnia, dissociation, pressure in the head, or loss of ordinary functioning.",
      "Do not follow teachers who use fear, secrecy, sexual access, money pressure, or isolation as spiritual tests.",
    ],
    safeEntry:
      "Use this wing before exploring any advanced page. If a topic sounds powerful, first ask: what is the safe foundation, what is the risk, what guidance is required, and what sign tells me to stop?",
    advancedTerritory:
      "The most advanced safety is not avoidance; it is correct placement. Powerful methods become sacred when given at the right time, by the right teacher, to the right student, with humility and integration.",
    safetyNote:
      "If practice produces severe physical symptoms, psychological instability, self-harm thoughts, or inability to function, stop advanced practice and seek qualified medical/mental-health support immediately.",
    crossLinks: ["Kumbhaka", "Kundalini", "Shatkarma", "Khechari", "Vajroli", "Siddhi", "Teacher Guidance", "Ahimsa"],
    sigil: "🜂",
  },
  {
    id: "tantra-clarity",
    num: 21,
    title: "Tantra Clarity",
    sanskrit: "Tantra Viveka — Method Without Distortion",
    domain: "Living Tradition",
    tier: "Advanced",
    headline: "Tantra is not a social-media aesthetic; it is a disciplined sacred technology of consciousness.",
    essence:
      "Tantra Clarity protects the word tantra from distortion. It explains tantra as method, loom, system, scripture, mantra-yantra-kriya technology, deity practice, subtle-body ritual, and non-dual recognition depending on tradition. It also separates authentic maturity from eroticized or commercial misuse.",
    riverConnection:
      "Tantric language touches Mantra, Mudra, Antar Kriya, Yantra, Kundalini, Guru Discernment, Siddhi, and Sacred Practice. This wing gives context so the seeker does not mix fragments without containment.",
    stageAnchors: [10, 11, 12, 14, 16, 17],
    keyPrinciples: [
      "Tantra does not mean only sexuality; many tantric streams center mantra, deity, ritual, visualization, philosophy, and liberation.",
      "Mantra is sacred sound, yantra is sacred form, tantra is the method/system that weaves sound, form, body, prana, and awareness.",
      "Tantra often uses what ordinary spirituality rejects, but this requires purification and guidance; otherwise it becomes indulgence disguised as freedom.",
      "Initiation, secrecy, and lineage exist to protect depth, not to create manipulation or guru control.",
      "A safe tantric orientation increases humility, devotion, discipline, and clarity; it does not increase entitlement, erotic manipulation, or power fantasy.",
    ],
    safeEntry:
      "Begin by studying meanings: mantra, yantra, tantra, kriya, diksha, bhairava, shakti, shiva, and kundalini. Keep practice simple: devotion, mantra, ethics, and meditation.",
    advancedTerritory:
      "Deity visualization, nyasa, chakra ritual, sexual-energy practice, kundalini kriya, and mantra purashcharana belong to qualified lineages and are not public DIY content.",
    safetyNote:
      "Any teacher using tantra to pressure sexual access, secrecy, boundary violations, or superiority should be treated as unsafe regardless of claimed lineage.",
    crossLinks: ["Tantra", "Mantra", "Yantra", "Kriya", "Diksha", "Shakti", "Kundalini", "Guru"],
    sigil: "△",
  },
  {
    id: "consciousness-states",
    num: 22,
    title: "Consciousness States",
    sanskrit: "Mandukya Map — Jagrat, Svapna, Sushupti, Turiya",
    domain: "Philosophy",
    tier: "Intermediate",
    headline: "The Self is not waking, dream, or deep sleep — it is that by which all three are known.",
    essence:
      "The Consciousness States wing gives a Mandukya-style map of waking (jagrat), dream (svapna), deep sleep (sushupti), and the fourth (turiya). It connects A-U-M to the states and then points beyond state-chasing toward the witness and Atman.",
    riverConnection:
      "This wing deepens Right View, Human Architecture, Dhyana, Samadhi, and Vedantic integration. It prevents the seeker from mistaking a peaceful state for the Self that knows all states.",
    stageAnchors: [1, 2, 15, 16, 17, 18],
    keyPrinciples: [
      "Jagrat is waking consciousness oriented through gross objects and the body-sense.",
      "Svapna is dream consciousness, where the mind projects an inner world and still experiences itself as a subject.",
      "Sushupti is deep sleep, where ordinary subject-object experience is absent but ignorance is not finally dissolved.",
      "Turiya is called the fourth not as another passing state but as the witnessing reality underlying the other three.",
      "AUM maps A to waking, U to dream, M to deep sleep, and the silence beyond sound to turiya.",
    ],
    safeEntry:
      "At the end of the day, observe: waking changed, dreams changed, deep sleep came and went. What is the continuity by which these are later known? Keep the inquiry gentle and non-forced.",
    advancedTerritory:
      "Formal Mandukya inquiry with Gaudapada's Karika, nididhyasana, and deep non-dual contemplation is advanced Vedantic work and benefits from a qualified teacher or mature study circle.",
    safetyNote:
      "Do not use non-dual language to deny ordinary responsibilities, emotions, relationships, or health needs. Turiya language should make life clearer, not dissociated.",
    crossLinks: ["Jagrat", "Svapna", "Sushupti", "Turiya", "AUM", "Sakshi", "Atman", "Vedanta"],
    sigil: "ॐ",
  },
  {
    id: "sacred-practice-layer",
    num: 23,
    title: "Sacred Practice Layer",
    sanskrit: "Puja, Japa, Yajna, Sankalpa, Seva",
    domain: "Living Tradition",
    tier: "Foundation",
    headline: "Practice becomes complete when technique is softened by offering.",
    essence:
      "The Sacred Practice Layer restores the devotional and ritual dimension of Sanatana practice: puja, japa, yajna, sankalpa, vrata, arati, prasada, seva, ishta devata, and bhakti. It balances technical yoga with reverence, gratitude, surrender, and service.",
    riverConnection:
      "This wing enriches Niyama, Mantra, Integration, and Sahaja Karma Yoga. It also protects Prana Vidya and Siddhi knowledge from becoming dry, ambitious, or ego-centered.",
    stageAnchors: [4, 5, 12, 17, 18],
    keyPrinciples: [
      "Puja is not mere ritual performance; it trains the body, speech, mind, senses, and heart to orient toward the sacred.",
      "Japa purifies speech and attention by repeating mantra with devotion and steadiness.",
      "Yajna is the principle of offering: action becomes sacred when it is not performed only for egoic grasping.",
      "Sankalpa gives practice a purified direction; vrata turns that direction into disciplined commitment.",
      "Seva tests devotion in the real world: service without superiority, display, or hidden demand.",
    ],
    safeEntry:
      "Begin with one simple lamp or bow, one short mantra, one sincere sankalpa, and one act of service. Keep it clean, consistent, and humble rather than elaborate.",
    advancedTerritory:
      "Temple rituals, deity-specific mantra initiations, homa/yajna procedures, nyasa, and complex vrata observances belong to tradition-specific guidance and should not be improvised carelessly.",
    safetyNote:
      "Ritual should increase humility and steadiness, not superstition, fear, superiority, or transactional bargaining with the Divine.",
    crossLinks: ["Puja", "Japa", "Yajna", "Sankalpa", "Vrata", "Seva", "Bhakti", "Ishvara Pranidhana"],
    sigil: "✺",
  },
  {
    id: "expanded-siddhi-catalogue",
    num: 24,
    title: "Expanded Siddhi Catalogue",
    sanskrit: "Vibhuti Grantha — Powers as Doctrine and Caution",
    domain: "Practice Support",
    tier: "Advanced",
    headline: "The safest siddhi knowledge is the knowledge that prevents siddhi chasing.",
    essence:
      "This wing expands the Siddhi Map into a comparative catalogue: the eight maha siddhis, the Bhagavata-style eighteen siddhis, five additional yogic perfections, Patanjali's Vibhuti Pada, and the variable idea of sixty-four siddhis across lineages. It is a doctrine-and-caution library, not an activation manual.",
    riverConnection:
      "This wing connects to Dharana, Dhyana, Samadhi, Sacred Integration, and Sahaja Karma Yoga. The more subtle the practice becomes, the more necessary it is to surrender fascination with power.",
    stageAnchors: [14, 15, 16, 17, 18],
    keyPrinciples: [
      "The eight maha siddhis are traditionally named as anima, mahima, laghima, garima, prapti, prakamya, ishitva, and vashitva.",
      "The Bhagavata model presents primary, secondary, and additional yogic perfections, but the same tradition warns that these can distract from the highest yoga.",
      "Patanjali's Vibhuti Pada describes powers through samyama, yet the larger Yoga goal remains kaivalya, not public display.",
      "There is no single universally fixed sixty-four siddhis list across all traditions; Sadhana OS treats it as a comparative lineage catalogue.",
      "A liberated person may display no powers; a person may display unusual powers and still be bound by ego.",
    ],
    safeEntry:
      "Study siddhis only to strengthen viveka: what is power, what is ego, what is liberation, and why does the tradition place non-attachment above fascination?",
    advancedTerritory:
      "Samyama aimed at powers, occult experimentation, mantra for siddhi, and energy practice for control over others are outside public Sadhana OS instruction and require strict lineage containment if approached at all.",
    safetyNote:
      "Any urge to become special, prove power, control others, predict destiny, or claim superiority is a warning sign. Return to yama, bhakti, humility, karma yoga, and the witness.",
    crossLinks: ["Siddhi", "Vibhuti", "Samyama", "Anima", "Mahima", "Kaivalya", "Vairagya", "Ahamkara"],
    sigil: "✦",
  },

  {
    id: "inner-ladder",
    num: 25,
    title: "Inner Ladder",
    sanskrit: "Kṣipta to Kaivalya — Chitta, Dhyāna, Samādhi",
    domain: "Mind Science",
    tier: "Intermediate",
    headline: "The path is not only from posture to meditation — it is from scattered mind to liberated awareness.",
    essence:
      "The Inner Ladder synthesizes Vyasa's five chitta-bhumis with Patanjali's dharana, dhyana, samprajnata samadhi, asamprajnata samadhi, nirbija samadhi, and kaivalya. It gives seekers a clear diagnostic map from chaotic mind to living freedom without turning higher states into egoic claims.",
    riverConnection:
      "This wing bridges Right View, Human Architecture, Antaraya Obstacles, Spiritual Experiences, Consciousness States, Dhyana, Samadhi, Sacred Integration, and Sahaja Karma Yoga. It helps users place their experience accurately in the inner ascent.",
    stageAnchors: [1, 2, 14, 15, 16, 17, 18],
    keyPrinciples: [
      "Kshipta, mudha, vikshipta, ekagra, and niruddha name the condition of the mind-field, not the worth of the person.",
      "Dharana becomes dhyana when concentration turns into unbroken flow.",
      "Savitarka, savicara, ananda, and asmita represent progressively subtler forms of object-supported absorption.",
      "Asamprajnata and nirbija samadhi are not blankness, sleep, dissociation, or ordinary breath-pause; they are advanced doctrine pointing beyond ordinary object support.",
      "Kaivalya or moksha is not a temporary meditative mood; it is freedom from misidentification, expressed through humility, service, and living awareness.",
    ],
    safeEntry:
      "Use the ladder diagnostically: is the mind scattered, dull, intermittently focused, one-pointed, or flowing? Choose supportive practice accordingly instead of forcing advanced techniques.",
    advancedTerritory:
      "Samprajnata, asamprajnata, niruddha, nirbija, and kaivalya belong to advanced samadhi doctrine and mature teacher-guided clarification. They are not self-labels for temporary experiences.",
    safetyNote:
      "Do not use this ladder to claim attainment, compare seekers, or bypass ordinary duties. Higher states must be tested through ethics, steadiness, compassion, and non-clinging action.",
    crossLinks: ["Kshipta", "Mudha", "Vikshipta", "Ekagra", "Niruddha", "Dharana", "Dhyana", "Samadhi", "Nirbija Samadhi", "Kaivalya"],
    sigil: "↟",
  },
  {
    id: "kundalini-process",
    num: 27,
    title: "Kundalini Process Model",
    sanskrit: "Śakti-Pravāha — The Containment of Awakening",
    domain: "Subtle Body",
    tier: "Teacher-Guided",
    headline: "Kundalini is a process of shakti unfolding through a prepared vessel, not a trick for producing intensity.",
    essence:
      "This wing treats kundalini as a containment-first process that unfolds through readiness, pranic reorganization, granthi pressure, witness stabilization, and integration. It is not a DIY activation manual and it does not reduce the process to heat, tingling, or dramatic states.",
    riverConnection:
      "Kundalini belongs after the body-prana base, the diagnostic and prescription layers, and the witness has begun to stabilize. It connects prana, granthi clearing, mantra, mudra, kriya, and sahaja living without replacing the foundational river.",
    stageAnchors: [7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18],
    keyPrinciples: [
      "Readiness, containment, and humility are part of the process, not obstacles to it.",
      "Shakti may surface as heat, current, vibration, spontaneous mantra, or pressure, but those signals require discrimination rather than excitement.",
      "Granthi pressure often explains why the process intensifies where attachment is still hidden.",
      "Witness stabilization matters more than peak energy, because without witness the same force can inflate identity.",
      "Integration in ordinary life is the true test of any kundalini framing.",
    ],
    safeEntry:
      "Study the process conceptually. Observe body, breath, sleep, attention, and conduct. Let the model improve discernment rather than provoke intensity.",
    advancedTerritory:
      "Lineage-specific kundalini activation, forced kumbhaka, energetic forcing, chakra manipulation, or ritual methods belong in teacher-guided containers and are not presented as self-serve practice here.",
    safetyNote:
      "If subtle work leads to insomnia, panic, pressure in the head, dissociation, grandiosity, or loss of ordinary functioning, stop intensifying and return to grounding, support, and simplification.",
    crossLinks: ["Shakti", "Prana", "Granthi", "Witness", "Sushumna", "Nadi", "Integration", "Sahaja"],
    sigil: "ॐ",
  },
  {
    id: "sahaja-stabilization",
    num: 28,
    title: "Sahaja Stabilization",
    sanskrit: "Natural Abidance — the ordinary life proof of realization",
    domain: "Living Tradition",
    tier: "Advanced",
    headline: "Realization is complete only when it can live in ordinary pressure without becoming a performance.",
    essence:
      "Sahaja Stabilization is the final integration wing. It shows how witness, insight, service, and humility mature into unforced daily life. The point is not to chase a higher state; the point is to make realization usable, kind, and reliable in work, relationship, boredom, and responsibility.",
    riverConnection:
      "This wing belongs after kundalini, diagnostic, and prescription literacy because sahaja is the stable flowering of the whole river, not a separate technique. It belongs to Stages 17–18 and completes the loop from witness to living awareness.",
    stageAnchors: [17, 18],
    keyPrinciples: [
      "Sahaja is proven by ordinary life, not by retreat electricity.",
      "Awareness that cannot survive pressure, boredom, or relationship is still fragile.",
      "The final freedom is non-ownership: states arise, actions happen, and identity does not harden around them.",
      "Service, humility, and truthful speech are the visible signs that the realization is embodied.",
      "No one gets to declare sahaja merely because quietness or spaciousness appeared in practice.",
    ],
    safeEntry:
      "Study the markers of stable realization. Notice where ordinary life still produces grasping, self-consciousness, or specialness. Use the wing as a mirror for integration rather than as a claim of attainment.",
    advancedTerritory:
      "The deepest implication of sahaja is not a new technique. It is the disciplined refusal to separate realization from conduct, relationships, and responsibility. Teachers may use the language of sahaja, but the proof is always lived.",
    safetyNote:
      "Beware of using sahaja language to bypass body care, duty, grief, repair, or feedback. If the claim of freedom makes the practitioner less kind, less honest, or less functional, it is not stable enough to trust.",
    crossLinks: ["Sahaja", "Witness", "Karma Yoga", "Bhakti", "Dhyana", "Samadhi", "Moksha"],
    sigil: "∞",
  },
  {
    id: "evolution-engine",
    num: 29,
    title: "Long-Term Evolution Engine",
    sanskrit: "Kala-Krama — Lifespan Adaptation and Recalibration",
    domain: "Practice Support",
    tier: "Advanced",
    headline: "The path must remain alive through seasons, plateaus, regressions, and aging.",
    essence:
      "The Long-Term Evolution Engine tracks how sadhana matures across years rather than sessions. It notices when a plateau is actually a seasonal transition, when regression requires simplification, and when a deeper stage should be protected rather than intensified.",
    riverConnection:
      "This wing comes after sahaja because the deepest test of realization is not whether it can be named; it is whether it can keep evolving without losing its center as life changes. It connects the full river to years, decades, and changing responsibilities.",
    stageAnchors: [1, 2, 3, 4, 5, 6, 17, 18],
    keyPrinciples: [
      "Practice changes with health, age, role, and energy availability.",
      "Plateaus often indicate a real need for rebalancing, not a failure of will.",
      "Regression can be a protective response when life is asking for recovery or simplification.",
      "The same practitioner may need expansion, purification, integration, or restoration in different seasons.",
      "Irreversible transformation matters more than intensity, novelty, or continuous upward momentum.",
    ],
    safeEntry:
      "Use this wing to understand how the path adapts over time: body, prana, mind, witness, insight, and integration should all be reviewed periodically so practice remains viable in real life.",
    advancedTerritory:
      "Long-range self-auditing, life-cycle adaptation, and stage recalibration are advanced because they require honesty, patience, and an ability to change practice without dramatic identity loss.",
    safetyNote:
      "Do not use evolution language to justify endless experimentation or to avoid commitment. The engine is for preserving continuity and deepening embodiment, not for perpetual reinvention.",
    crossLinks: ["Plateau", "Regression", "Seasonality", "Aging", "Integration", "Sahaja", "Karma Yoga"],
    sigil: "⟡",
  },
];

export const WING_DOMAIN_COLORS: Record<WingDomain, string> = {
  "Subtle Body": "text-violet-400/80",
  "Mind Science": "text-blue-400/80",
  "Sound & Mantra": "text-amber-400/80",
  "Philosophy": "text-emerald-400/70",
  "Practice Support": "text-primary/80",
  "Living Tradition": "text-rose-400/70",
};

export const WING_TIER_COLORS: Record<WingTier, string> = {
  "Foundation": "bg-emerald-900/20 text-emerald-400/80 border-emerald-700/20",
  "Intermediate": "bg-amber-900/20 text-amber-400/80 border-amber-700/20",
  "Advanced": "bg-primary/10 text-primary border-primary/30",
  "Teacher-Guided": "bg-orange-900/20 text-orange-400/80 border-orange-700/30",
};
