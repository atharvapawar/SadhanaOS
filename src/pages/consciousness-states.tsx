import { Link } from "wouter";
import { motion, type Variants } from "framer-motion";
import { SafetyScopeNotice } from "@/components/safety-scope-notice";
import {
  AUM_CONSCIOUSNESS_MAP,
  CONSCIOUSNESS_CONFUSIONS,
  CONSCIOUSNESS_INQUIRIES,
  CONSCIOUSNESS_PROTECTED_BOUNDARIES,
  CONSCIOUSNESS_SAFE_SEQUENCE,
  CONSCIOUSNESS_STATES,
  CONSCIOUSNESS_STATES_PRINCIPLES,
} from "@/data/consciousness-states";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 22, filter: "blur(4px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const } },
};

export default function ConsciousnessStates() {
  return (
    <article className="min-h-screen min-w-0 overflow-x-hidden">
      <section className="relative overflow-hidden border-b border-white/[0.05] pb-20 pt-20 sm:pt-28">
        <div className="pointer-events-none absolute inset-0">
          <div
            className="absolute left-1/2 top-0 h-[460px] w-[760px] -translate-x-1/2 rounded-full opacity-[0.09]"
            style={{ background: "radial-gradient(ellipse at center, #cca84e 0%, transparent 68%)", filter: "blur(84px)" }}
          />
          <div className="absolute inset-0 sacred-grid opacity-[0.12]" />
        </div>

        <motion.div
          className="container relative z-10 mx-auto max-w-5xl px-4 sm:px-6 min-w-0"
          initial="hidden"
          animate="visible"
          transition={{ staggerChildren: 0.08 }}
        >
          <motion.p variants={fadeUp} className="mb-6 text-[11px] font-semibold uppercase tracking-[0.24em] text-primary/60 safe-copy">
            Mandukya Consciousness Map
          </motion.p>
          <motion.h1 variants={fadeUp} className="mb-6 font-serif text-4xl leading-[1.08] text-foreground sm:text-5xl md:text-6xl safe-title">
            Waking, dream, and deep sleep are known.
            <span className="text-primary italic"> What is the knower?</span>
          </motion.h1>
          <motion.p variants={fadeUp} className="max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg safe-copy">
            This wing gives a Mandukya-style map of Jagrat, Svapna, Sushupti, Turiya, Sakshi, Atman, and AUM. It is a Vedantic inquiry map — not a trance-hunting method or claim of attainment.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
            <Link href="/knowledge-wings" className="rounded-full border border-primary/40 bg-primary/10 px-5 py-2.5 text-xs uppercase tracking-widest text-primary transition hover:bg-primary/15 safe-tap-target safe-copy">
              Back to Knowledge Wings
            </Link>
            <Link href="/spiritual-experiences" className="rounded-full border border-white/10 bg-white/[0.025] px-5 py-2.5 text-xs uppercase tracking-widest text-muted-foreground transition hover:border-primary/20 hover:text-foreground safe-tap-target safe-copy">
              Experiences Map
            </Link>
            <Link href="/daily-sadhana" className="rounded-full border border-white/10 bg-white/[0.025] px-5 py-2.5 text-xs uppercase tracking-widest text-muted-foreground transition hover:border-primary/20 hover:text-foreground safe-tap-target safe-copy">
              Daily Sadhana
            </Link>
          </motion.div>
        </motion.div>
      </section>

      <div className="container mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 min-w-0">
        <section className="mb-14 sm:mb-20">
          <SafetyScopeNotice variant="full" id="consciousness-states-safety-scope" />
        </section>

        <section className="mb-14 sm:mb-20">
          <SectionHeading eyebrow="Operating Principles" title="Four foundations for Vedantic state inquiry" />
          <div className="grid gap-4 md:grid-cols-2 min-w-0">
            {CONSCIOUSNESS_STATES_PRINCIPLES.map((principle, index) => (
              <motion.article
                key={principle.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: index * 0.04 }}
                className="rounded-3xl border border-primary/12 bg-card/35 p-5 safe-card min-w-0"
              >
                <div className="mb-4 flex h-8 w-8 items-center justify-center rounded-full border border-primary/25 bg-primary/10 text-xs font-semibold text-primary">
                  {index + 1}
                </div>
                <h3 className="mb-3 font-serif text-xl text-foreground safe-title">{principle.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground safe-copy">{principle.body}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="mb-14 sm:mb-20">
          <SectionHeading eyebrow="Four States" title="The Mandukya map: A, U, M, and the silence beyond sound" />
          <div className="grid gap-5 lg:grid-cols-2 min-w-0">
            {CONSCIOUSNESS_STATES.map((state, index) => (
              <motion.article
                key={state.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: Math.min(index * 0.05, 0.22) }}
                className="rounded-[2rem] border border-white/8 bg-gradient-to-br from-card/40 via-background to-primary/[0.035] p-5 sm:p-6 safe-card min-w-0"
              >
                <div className="mb-2 text-[10px] font-semibold uppercase tracking-widest text-primary/60 safe-copy">{state.sanskrit}</div>
                <h3 className="font-serif text-2xl text-foreground safe-title">{state.title}</h3>
                <div className="mt-3 inline-flex rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-primary/75 safe-copy">
                  {state.aumCorrespondence}
                </div>
                <div className="mt-5 grid gap-3">
                  <InfoBlock label="Ordinary Experience" value={state.ordinaryExperience} />
                  <InfoBlock label="Mandukya Lens" value={state.mandukyaLens} />
                  <InfoBlock label="Practice Insight" value={state.practiceInsight} tone="green" />
                  <InfoBlock label="Confusion to Avoid" value={state.confusionToAvoid} tone="warn" />
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="mb-14 sm:mb-20">
          <SectionHeading eyebrow="AUM Map" title="Sound becomes a contemplative architecture of consciousness" />
          <div className="grid gap-4 md:grid-cols-4 min-w-0">
            {AUM_CONSCIOUSNESS_MAP.map((item) => (
              <article key={item.syllable} className="rounded-[2rem] border border-primary/15 bg-primary/[0.045] p-5 safe-card min-w-0">
                <div className="mb-3 font-serif text-4xl text-primary safe-title">{item.syllable}</div>
                <h3 className="mb-3 text-sm font-semibold uppercase tracking-widest text-foreground/80 safe-copy">{item.state}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground safe-copy">{item.function}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mb-14 sm:mb-20">
          <SectionHeading eyebrow="Confusion Clearing" title="Where non-dual language often becomes distorted" />
          <div className="space-y-4 min-w-0">
            {CONSCIOUSNESS_CONFUSIONS.map((item, index) => (
              <motion.article
                key={item.mistaken}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: Math.min(index * 0.04, 0.22) }}
                className="grid gap-4 rounded-[1.75rem] border border-white/8 bg-white/[0.025] p-5 safe-card md:grid-cols-[0.9fr_1.1fr] min-w-0"
              >
                <div className="rounded-2xl border border-amber-600/20 bg-amber-900/10 p-4 min-w-0">
                  <div className="mb-2 text-[10px] font-semibold uppercase tracking-widest text-amber-300/75 safe-copy">Mistaken View</div>
                  <p className="text-sm leading-relaxed text-foreground/78 safe-copy">{item.mistaken}</p>
                </div>
                <div className="rounded-2xl border border-primary/15 bg-primary/[0.045] p-4 min-w-0">
                  <div className="mb-2 text-[10px] font-semibold uppercase tracking-widest text-primary/65 safe-copy">Clearer View</div>
                  <p className="text-sm leading-relaxed text-foreground/78 safe-copy">{item.clearer}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="mb-14 grid gap-5 lg:grid-cols-[0.95fr_1.05fr] sm:mb-20 min-w-0">
          <div className="rounded-[2rem] border border-primary/20 bg-primary/[0.055] p-6 sm:p-8 safe-card min-w-0">
            <div className="mb-4 text-[10px] font-semibold uppercase tracking-widest text-primary/65 safe-copy">Safe Sequence</div>
            <h2 className="mb-4 font-serif text-2xl text-foreground safe-title">Do not escape the world. Recognize the awareness that knows every state.</h2>
            <p className="text-sm leading-relaxed text-foreground/70 safe-copy">
              Consciousness inquiry matures when it makes waking life more dharmic, dream life less binding, sleep more respected, and meditation less egoic.
            </p>
          </div>
          <div className="grid gap-3 min-w-0">
            {CONSCIOUSNESS_SAFE_SEQUENCE.map((step, index) => (
              <div key={step} className="flex gap-3 rounded-2xl border border-white/10 bg-white/[0.025] p-4 safe-card min-w-0">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-primary/25 bg-primary/10 text-[10px] font-semibold text-primary">
                  {index + 1}
                </span>
                <p className="text-sm leading-relaxed text-foreground/75 safe-copy">{step}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-14 sm:mb-20">
          <SectionHeading eyebrow="Inquiry Prompts" title="Gentle contemplations for mature Vedantic reflection" />
          <div className="grid gap-4 md:grid-cols-2 min-w-0">
            {CONSCIOUSNESS_INQUIRIES.map((inquiry) => (
              <article key={inquiry.title} className="rounded-[2rem] border border-white/8 bg-card/30 p-5 safe-card min-w-0">
                <h3 className="font-serif text-xl text-foreground safe-title">{inquiry.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-foreground/78 safe-copy">{inquiry.prompt}</p>
                <div className="mt-4 rounded-2xl border border-amber-600/20 bg-amber-900/10 p-4 text-sm leading-relaxed text-amber-100/80 safe-copy">
                  {inquiry.safeBoundary}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mb-14 sm:mb-20 rounded-[2rem] border border-amber-600/20 bg-amber-900/10 p-6 sm:p-8 safe-card min-w-0">
          <div className="mb-4 text-[10px] font-semibold uppercase tracking-widest text-amber-300/75 safe-copy">Protected Boundaries</div>
          <h2 className="mb-5 font-serif text-2xl text-foreground safe-title">Non-duality must not become bypassing, dullness, or spiritual performance.</h2>
          <div className="grid gap-3 md:grid-cols-2">
            {CONSCIOUSNESS_PROTECTED_BOUNDARIES.map((boundary) => (
              <div key={boundary} className="flex gap-2 rounded-2xl border border-white/10 bg-background/35 p-4 min-w-0">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-300/80" />
                <p className="text-sm leading-relaxed text-foreground/76 safe-copy">{boundary}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-[2rem] border border-primary/20 bg-gradient-to-br from-primary/[0.08] via-background to-transparent p-6 sm:p-8 safe-card min-w-0">
          <div className="mb-4 text-[10px] font-semibold uppercase tracking-widest text-primary/65 safe-copy">Integration Mantra</div>
          <p className="max-w-3xl font-serif text-2xl leading-relaxed text-foreground/90 safe-title">
            The state changes; the witness knows. The witness is recognized; life becomes service. This is Vedantic clarity becoming living awareness.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/spiritual-experiences" className="rounded-full border border-primary/40 bg-primary/10 px-5 py-2.5 text-xs uppercase tracking-widest text-primary transition hover:bg-primary/15 safe-tap-target safe-copy">
              Experience Discernment
            </Link>
            <Link href="/daily-sadhana" className="rounded-full border border-white/10 bg-white/[0.025] px-5 py-2.5 text-xs uppercase tracking-widest text-muted-foreground transition hover:border-primary/20 hover:text-foreground safe-tap-target safe-copy">
              Daily Integration
            </Link>
          </div>
        </section>
      </div>
    </article>
  );
}

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-7 min-w-0">
      <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-primary/50 safe-copy">{eyebrow}</p>
      <h2 className="font-serif text-2xl leading-tight text-foreground sm:text-3xl safe-title">{title}</h2>
    </div>
  );
}

function InfoBlock({ label, value, tone = "default" }: { label: string; value: string; tone?: "default" | "warn" | "green" }) {
  const toneClass =
    tone === "warn"
      ? "border-amber-600/20 bg-amber-900/10 text-foreground/76"
      : tone === "green"
        ? "border-emerald-700/20 bg-emerald-900/10 text-foreground/76"
        : "border-white/10 bg-white/[0.025] text-muted-foreground";
  return (
    <div className={`rounded-2xl border p-4 min-w-0 ${toneClass}`}>
      <div className="mb-2 text-[10px] font-semibold uppercase tracking-widest text-primary/55 safe-copy">{label}</div>
      <p className="text-sm leading-relaxed safe-copy">{value}</p>
    </div>
  );
}
