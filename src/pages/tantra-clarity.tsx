import { Link } from "wouter";
import { motion, type Variants } from "framer-motion";
import { SafetyScopeNotice } from "@/components/safety-scope-notice";
import {
  TANTRA_BOUNDARIES,
  TANTRA_CLARITY_PILLARS,
  TANTRA_CLARITY_PRINCIPLES,
  TANTRA_CONFUSIONS,
  TANTRA_RED_FLAGS,
  TANTRA_SAFE_SEQUENCE,
  type TantraBoundary,
} from "@/data/tantra-clarity";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 22, filter: "blur(4px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const } },
};

const laneTone: Record<TantraBoundary["lane"], string> = {
  "Open Study": "border-emerald-700/25 bg-emerald-900/12 text-emerald-300/90",
  "Teacher-Guided": "border-sky-700/25 bg-sky-900/12 text-sky-300/90",
  "Do-Not-DIY": "border-amber-600/30 bg-amber-900/14 text-amber-300/90",
};

export default function TantraClarity() {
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
            Tantra Clarity
          </motion.p>
          <motion.h1 variants={fadeUp} className="mb-6 font-serif text-4xl leading-[1.08] text-foreground sm:text-5xl md:text-6xl safe-title">
            Tantra is sacred method, not
            <span className="text-primary italic"> boundaryless mystique.</span>
          </motion.h1>
          <motion.p variants={fadeUp} className="max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg safe-copy">
            This wing clarifies tantra, mantra, yantra, kriya, diksha, Shakti, deity practice, and protected ritual territory.
            It keeps the knowledge deep while removing confusion, sensationalism, and unsafe public instruction.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
            <Link href="/knowledge-wings" className="rounded-full border border-primary/40 bg-primary/10 px-5 py-2.5 text-xs uppercase tracking-widest text-primary transition hover:bg-primary/15 safe-tap-target safe-copy">
              Back to Knowledge Wings
            </Link>
            <Link href="/do-not-do" className="rounded-full border border-white/10 bg-white/[0.025] px-5 py-2.5 text-xs uppercase tracking-widest text-muted-foreground transition hover:border-primary/20 hover:text-foreground safe-tap-target safe-copy">
              Safety Temple
            </Link>
            <Link href="/adhikara-readiness" className="rounded-full border border-white/10 bg-white/[0.025] px-5 py-2.5 text-xs uppercase tracking-widest text-muted-foreground transition hover:border-primary/20 hover:text-foreground safe-tap-target safe-copy">
              Readiness System
            </Link>
          </motion.div>
        </motion.div>
      </section>

      <div className="container mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 min-w-0">
        <section className="mb-14 sm:mb-20">
          <SafetyScopeNotice variant="full" id="tantra-clarity-safety-scope" />
        </section>

        <section className="mb-14 sm:mb-20">
          <SectionHeading eyebrow="Operating Principles" title="Four foundations for understanding tantra without distortion" />
          <div className="grid gap-4 md:grid-cols-2 min-w-0">
            {TANTRA_CLARITY_PRINCIPLES.map((principle, index) => (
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
          <SectionHeading eyebrow="Core Distinctions" title="The six terms most often confused in modern tantra language" />
          <div className="grid gap-5 lg:grid-cols-2 min-w-0">
            {TANTRA_CLARITY_PILLARS.map((pillar, index) => (
              <motion.article
                key={pillar.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: Math.min(index * 0.04, 0.24) }}
                className="rounded-[2rem] border border-white/8 bg-gradient-to-br from-card/40 via-background to-primary/[0.035] p-5 sm:p-6 safe-card min-w-0"
              >
                <div className="mb-2 text-[10px] font-semibold uppercase tracking-widest text-primary/60 safe-copy">{pillar.sanskrit}</div>
                <h3 className="font-serif text-2xl text-foreground safe-title">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-foreground/78 safe-copy">{pillar.essence}</p>
                <div className="mt-5 grid gap-3">
                  <InfoBlock label="Clarification" value={pillar.clarification} />
                  <InfoBlock label="Common Distortion" value={pillar.distortion} tone="warn" />
                  <div className="rounded-2xl border border-emerald-700/20 bg-emerald-900/10 p-4 min-w-0">
                    <div className="mb-2 text-[10px] font-semibold uppercase tracking-widest text-emerald-300/75 safe-copy">Safe Integration</div>
                    <ul className="space-y-2">
                      {pillar.safeIntegration.map((item) => (
                        <li key={item} className="flex gap-2 text-sm leading-relaxed text-foreground/75 safe-copy">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-300/70" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="mb-14 sm:mb-20">
          <SectionHeading eyebrow="Confusion Clearing" title="What tantra is not — and what is more accurate" />
          <div className="space-y-4 min-w-0">
            {TANTRA_CONFUSIONS.map((item, index) => (
              <motion.article
                key={item.mistakenView}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: Math.min(index * 0.035, 0.22) }}
                className="grid gap-4 rounded-[1.75rem] border border-white/8 bg-white/[0.025] p-5 safe-card md:grid-cols-[0.9fr_1.1fr] min-w-0"
              >
                <div className="rounded-2xl border border-amber-600/20 bg-amber-900/10 p-4 min-w-0">
                  <div className="mb-2 text-[10px] font-semibold uppercase tracking-widest text-amber-300/75 safe-copy">Mistaken View</div>
                  <p className="text-sm leading-relaxed text-foreground/78 safe-copy">{item.mistakenView}</p>
                </div>
                <div className="rounded-2xl border border-primary/15 bg-primary/[0.045] p-4 min-w-0">
                  <div className="mb-2 text-[10px] font-semibold uppercase tracking-widest text-primary/65 safe-copy">Clearer View</div>
                  <p className="text-sm leading-relaxed text-foreground/78 safe-copy">{item.clearerView}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="mb-14 sm:mb-20">
          <SectionHeading eyebrow="Protected Boundaries" title="What remains open study, teacher-guided, or do-not-DIY" />
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3 min-w-0">
            {TANTRA_BOUNDARIES.map((boundary) => (
              <article key={boundary.id} className="rounded-[2rem] border border-white/8 bg-card/30 p-5 safe-card min-w-0">
                <span className={`inline-flex rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-widest ${laneTone[boundary.lane]}`}>
                  {boundary.lane}
                </span>
                <h3 className="mt-4 font-serif text-xl text-foreground safe-title">{boundary.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground safe-copy">{boundary.whyProtected}</p>
                <div className="mt-4 text-[10px] font-semibold uppercase tracking-widest text-primary/55 safe-copy">Safer Alternative</div>
                <ul className="mt-2 space-y-2">
                  {boundary.safeAlternative.map((item) => (
                    <li key={item} className="flex gap-2 text-sm leading-relaxed text-foreground/72 safe-copy">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/70" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="mb-14 grid gap-5 lg:grid-cols-[0.9fr_1.1fr] sm:mb-20 min-w-0">
          <div className="rounded-[2rem] border border-primary/20 bg-primary/[0.055] p-6 sm:p-8 safe-card min-w-0">
            <div className="mb-4 text-[10px] font-semibold uppercase tracking-widest text-primary/65 safe-copy">Safe Sequence</div>
            <h2 className="mb-4 font-serif text-2xl text-foreground safe-title">The tantric door opens after the vessel is made sacred.</h2>
            <p className="text-sm leading-relaxed text-foreground/70 safe-copy">
              Sadhana OS keeps tantra after ethics, lifestyle, guru discernment, mantra respect, and readiness — not because tantra is weak, but because tantra is powerful.
            </p>
          </div>
          <div className="grid gap-3 min-w-0">
            {TANTRA_SAFE_SEQUENCE.map((step, index) => (
              <div key={step} className="flex gap-3 rounded-2xl border border-white/10 bg-white/[0.025] p-4 safe-card min-w-0">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-primary/25 bg-primary/10 text-[10px] font-semibold text-primary">
                  {index + 1}
                </span>
                <p className="text-sm leading-relaxed text-foreground/75 safe-copy">{step}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-14 sm:mb-20 rounded-[2rem] border border-destructive/20 bg-destructive/8 p-6 sm:p-8 safe-card min-w-0">
          <div className="mb-4 text-[10px] font-semibold uppercase tracking-widest text-red-300/75 safe-copy">Red Flags</div>
          <h2 className="mb-5 font-serif text-2xl text-foreground safe-title">Leave or pause when tantra becomes manipulation.</h2>
          <div className="grid gap-3 md:grid-cols-2">
            {TANTRA_RED_FLAGS.map((flag) => (
              <div key={flag} className="flex gap-2 rounded-2xl border border-white/10 bg-background/35 p-4 min-w-0">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-red-300/80" />
                <p className="text-sm leading-relaxed text-foreground/76 safe-copy">{flag}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-[2rem] border border-primary/20 bg-gradient-to-br from-primary/[0.08] via-background to-transparent p-6 sm:p-8 safe-card min-w-0">
          <div className="mb-4 text-[10px] font-semibold uppercase tracking-widest text-primary/65 safe-copy">Integration Mantra</div>
          <p className="max-w-3xl font-serif text-2xl leading-relaxed text-foreground/90 safe-title">
            Tantra becomes safe when method is held by ethics, energy is held by humility, secrecy is held by accountability, and power is surrendered into liberation.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/do-not-do" className="rounded-full border border-primary/40 bg-primary/10 px-5 py-2.5 text-xs uppercase tracking-widest text-primary transition hover:bg-primary/15 safe-tap-target safe-copy">
              Safety Temple
            </Link>
            <Link href="/knowledge-wings" className="rounded-full border border-white/10 bg-white/[0.025] px-5 py-2.5 text-xs uppercase tracking-widest text-muted-foreground transition hover:border-primary/20 hover:text-foreground safe-tap-target safe-copy">
              Guru Discernment Wing
            </Link>
            <Link href="/daily-sadhana" className="rounded-full border border-white/10 bg-white/[0.025] px-5 py-2.5 text-xs uppercase tracking-widest text-muted-foreground transition hover:border-primary/20 hover:text-foreground safe-tap-target safe-copy">
              Daily Sadhana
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
      <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-primary/55 safe-copy">{eyebrow}</p>
      <h2 className="font-serif text-2xl leading-tight text-foreground sm:text-3xl safe-title">{title}</h2>
    </div>
  );
}

function InfoBlock({ label, value, tone = "normal" }: { label: string; value: string; tone?: "normal" | "warn" }) {
  const classes =
    tone === "warn"
      ? "border-amber-600/20 bg-amber-900/10 text-amber-100/80"
      : "border-primary/12 bg-primary/[0.045] text-foreground/76";

  return (
    <div className={`rounded-2xl border p-4 min-w-0 ${classes}`}>
      <div className="mb-2 text-[10px] font-semibold uppercase tracking-widest text-primary/55 safe-copy">{label}</div>
      <p className="text-sm leading-relaxed safe-copy">{value}</p>
    </div>
  );
}
