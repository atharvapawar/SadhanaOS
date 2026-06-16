import { Link } from "wouter";
import { motion, type Variants } from "framer-motion";
import { SafetyScopeNotice } from "@/components/safety-scope-notice";
import {
  DISCERNMENT_SIGNS,
  GURU_DISCERNMENT_PRINCIPLES,
  GURU_DISCERNMENT_PROTOCOLS,
  GURU_SAFETY_MANTRA,
  INITIATION_BOUNDARIES,
  TEACHER_TYPES,
  type DiscernmentSign,
} from "@/data/guru-discernment";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 22, filter: "blur(4px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const } },
};

const domainTone: Record<DiscernmentSign["domain"], string> = {
  Integrity: "text-amber-200/80 border-amber-300/20 bg-amber-950/15",
  Boundary: "text-rose-200/80 border-rose-300/20 bg-rose-950/15",
  Lineage: "text-sky-200/80 border-sky-300/20 bg-sky-950/15",
  Humility: "text-emerald-200/80 border-emerald-300/20 bg-emerald-950/15",
  Competence: "text-violet-200/80 border-violet-300/20 bg-violet-950/15",
  Freedom: "text-primary/85 border-primary/25 bg-primary/10",
};

export default function GuruDiscernment() {
  return (
    <article className="min-h-screen min-w-0 overflow-x-hidden">
      <section className="relative overflow-hidden border-b border-white/[0.05] pb-20 pt-20 sm:pt-28">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-0 h-[460px] w-[760px] -translate-x-1/2 rounded-full opacity-[0.09]" style={{ background: "radial-gradient(ellipse at center, #cca84e 0%, transparent 68%)", filter: "blur(84px)" }} />
          <div className="absolute inset-0 sacred-grid opacity-[0.12]" />
        </div>

        <motion.div className="container relative z-10 mx-auto max-w-5xl px-4 sm:px-6 min-w-0" initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.08 } } }}>
          <motion.div variants={fadeUp} className="mb-6 flex flex-wrap gap-3">
            <Link href="/knowledge-wings" className="rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-xs uppercase tracking-widest text-primary transition hover:bg-primary/15 safe-tap-target">← Knowledge Wings</Link>
            <Link href="/do-not-do" className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs uppercase tracking-widest text-muted-foreground transition hover:text-foreground safe-tap-target">Safety Temple</Link>
            <Link href="/tantra-clarity" className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs uppercase tracking-widest text-muted-foreground transition hover:text-foreground safe-tap-target">Tantra Clarity</Link>
          </motion.div>

          <motion.p variants={fadeUp} className="mb-4 text-xs uppercase tracking-[0.35em] text-primary/70 safe-copy">Guru Discernment</motion.p>
          <motion.h1 variants={fadeUp} className="max-w-4xl font-serif text-4xl leading-tight text-foreground sm:text-5xl lg:text-6xl safe-title">Reverence With Clear Eyes</motion.h1>
          <motion.p variants={fadeUp} className="mt-6 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg safe-copy">
            A true teacher protects the path by clarifying dharma, correcting ego, and returning the seeker to freedom. This wing teaches how to respect lineage and guidance without surrendering discrimination, consent, health, or ordinary responsibility.
          </motion.p>
        </motion.div>
      </section>

      <main className="container mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 min-w-0">
        <SafetyScopeNotice />

        <section className="mt-10 grid gap-4 md:grid-cols-2">
          {GURU_DISCERNMENT_PRINCIPLES.map((principle) => (
            <motion.div key={principle.title} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} className="rounded-[2rem] border border-white/10 bg-card/25 p-6 safe-card">
              <h2 className="font-serif text-xl text-foreground safe-title">{principle.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground safe-copy">{principle.body}</p>
            </motion.div>
          ))}
        </section>

        <section className="mt-16">
          <SectionHeading eyebrow="Teacher Types" title="Not every helpful teacher is a guru — and not every guru-claim deserves surrender." />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {TEACHER_TYPES.map((type) => (
              <motion.article key={type.name} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} className="rounded-[2rem] border border-white/10 bg-background/60 p-5 safe-card min-w-0">
                <p className="text-[10px] uppercase tracking-widest text-primary/55 safe-copy">{type.sanskrit}</p>
                <h3 className="mt-2 font-serif text-2xl text-foreground safe-title">{type.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground safe-copy">{type.role}</p>
                <p className="mt-4 text-sm leading-relaxed text-foreground/75 safe-copy"><span className="text-primary/70">Healthy function:</span> {type.healthyFunction}</p>
                <p className="mt-3 text-sm leading-relaxed text-amber-200/75 safe-copy"><span className="text-primary/70">Limitation:</span> {type.limitation}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="mt-16 rounded-[2.5rem] border border-primary/20 bg-gradient-to-br from-primary/[0.08] via-card/25 to-background p-6 sm:p-8 safe-card">
          <p className="text-xs uppercase tracking-[0.28em] text-primary/60 safe-copy">Discernment Matrix</p>
          <h2 className="mt-2 font-serif text-3xl text-foreground safe-title">Healthy guidance versus red-flag authority</h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground safe-copy">The safest teacher does not weaken the student's conscience. Good guidance increases humility, clarity, boundaries, and capacity for dharma.</p>
          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            {DISCERNMENT_SIGNS.map((sign) => (
              <motion.article key={sign.title} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} className="rounded-[2rem] border border-white/10 bg-black/15 p-5 safe-card min-w-0">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <span className={`rounded-full border px-3 py-1 text-[10px] uppercase tracking-widest ${domainTone[sign.domain]}`}>{sign.domain}</span>
                </div>
                <h3 className="font-serif text-2xl text-foreground safe-title">{sign.title}</h3>
                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  <InfoBlock label="Healthy Sign" value={sign.healthySign} />
                  <InfoBlock label="Red Flag" value={sign.redFlag} tone="warn" />
                </div>
                <p className="mt-4 rounded-2xl border border-primary/15 bg-primary/[0.04] p-4 text-sm leading-relaxed text-foreground/75 safe-copy"><span className="text-primary/70">Seeker response:</span> {sign.seekerResponse}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <SectionHeading eyebrow="Initiation Boundaries" title="Some knowledge can be studied publicly; some practice belongs only in proper containment." />
          <div className="grid gap-5 md:grid-cols-2">
            {INITIATION_BOUNDARIES.map((boundary) => (
              <motion.article key={boundary.area} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} className="rounded-[2rem] border border-white/10 bg-card/25 p-5 safe-card min-w-0">
                <h3 className="font-serif text-2xl text-foreground safe-title">{boundary.area}</h3>
                <p className="mt-4 text-sm leading-relaxed text-emerald-100/75 safe-copy"><span className="text-primary/70">Open study:</span> {boundary.safeUnderstanding}</p>
                <p className="mt-3 text-sm leading-relaxed text-amber-100/75 safe-copy"><span className="text-primary/70">Teacher-guided:</span> {boundary.teacherGuidedBoundary}</p>
                <p className="mt-3 rounded-2xl border border-red-300/15 bg-red-950/10 p-4 text-sm leading-relaxed text-rose-100/80 safe-copy"><span className="text-primary/70">Do not:</span> {boundary.doNotDo}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="mt-16 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="rounded-[2rem] border border-primary/20 bg-primary/[0.055] p-6 sm:p-8 safe-card min-w-0">
            <p className="text-xs uppercase tracking-[0.28em] text-primary/60 safe-copy">Protocols</p>
            <h2 className="mt-2 font-serif text-3xl text-foreground safe-title">How to move slowly without becoming cynical.</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground safe-copy">The aim is not to reject teachers. The aim is to approach guidance with enough maturity that real help can be received and unsafe authority can be recognized early.</p>
          </div>
          <div className="grid gap-3 min-w-0">
            {GURU_DISCERNMENT_PROTOCOLS.map((protocol) => (
              <div key={protocol.title} className="rounded-2xl border border-white/10 bg-white/[0.025] p-4 safe-card min-w-0">
                <h3 className="font-serif text-lg text-foreground safe-title">{protocol.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground safe-copy">{protocol.when}</p>
                <ul className="mt-3 space-y-2">
                  {protocol.steps.map((step) => (
                    <li key={step} className="flex gap-2 text-sm leading-relaxed text-foreground/72 safe-copy"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/70" /><span>{step}</span></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16 rounded-[2rem] border border-amber-600/20 bg-amber-950/10 p-6 sm:p-8 safe-card min-w-0">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-amber-300/70 safe-copy">Discernment Mantra</p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {GURU_SAFETY_MANTRA.map((line) => (
              <div key={line} className="rounded-2xl border border-amber-500/15 bg-black/15 p-4 text-center font-serif text-base text-foreground/82 safe-copy">{line}</div>
            ))}
          </div>
          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted-foreground safe-copy">Guru Discernment protects Prana Vidya, Tantra Clarity, Siddhi doctrine, Sacred Practice, and every advanced wing from becoming dependency, exploitation, or spiritual bypassing.</p>
        </section>
      </main>
    </article>
  );
}

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-8 max-w-3xl min-w-0">
      <div className="mb-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-primary/55 safe-copy">{eyebrow}</div>
      <h2 className="font-serif text-3xl leading-tight text-foreground sm:text-4xl safe-title">{title}</h2>
    </div>
  );
}

function InfoBlock({ label, value, tone = "normal" }: { label: string; value: string; tone?: "normal" | "warn" }) {
  return (
    <div className={`rounded-2xl border p-4 ${tone === "warn" ? "border-red-300/15 bg-red-950/10" : "border-white/10 bg-white/[0.025]"}`}>
      <p className="text-[10px] uppercase tracking-widest text-primary/55 safe-copy">{label}</p>
      <p className="mt-2 text-sm leading-relaxed text-foreground/75 safe-copy">{value}</p>
    </div>
  );
}
