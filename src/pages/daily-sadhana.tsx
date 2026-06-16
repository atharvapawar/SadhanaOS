import { motion } from "framer-motion";
import { Link } from "wouter";
import { SafetyScopeNotice } from "@/components/safety-scope-notice";
import {
  DAILY_SADHANA_BOUNDARIES,
  DAILY_SADHANA_PHASES,
  DAILY_SADHANA_PRINCIPLES,
  DAILY_SADHANA_TEMPLATES,
  type DailySadhanaSafety,
} from "@/data/daily-sadhana-sequence";

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0 },
};

const safetyTone: Record<DailySadhanaSafety, string> = {
  "Beginner-Safe": "border-emerald-400/20 bg-emerald-400/8 text-emerald-200/85",
  "Steady Practice": "border-sky-400/20 bg-sky-400/8 text-sky-200/85",
  "Teacher-Guided": "border-amber-400/20 bg-amber-400/8 text-amber-200/85",
  "Do-Not-DIY": "border-destructive/25 bg-destructive/8 text-destructive-foreground/85",
  Integration: "border-primary/25 bg-primary/10 text-primary/90",
};

export default function DailySadhana() {
  return (
    <article className="min-h-screen min-w-0 overflow-x-hidden">
      <section className="relative overflow-hidden border-b border-white/[0.05] pb-20 pt-20 sm:pt-28">
        <div className="pointer-events-none absolute inset-0">
          <div
            className="absolute left-1/2 top-0 h-[460px] w-[780px] -translate-x-1/2 rounded-full opacity-[0.08]"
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
            Daily Integrated Sadhana
          </motion.p>
          <motion.h1 variants={fadeUp} className="mb-6 font-serif text-4xl leading-[1.08] text-foreground sm:text-5xl md:text-6xl safe-title">
            The practical current that carries the river
            <span className="text-primary italic"> into one real day.</span>
          </motion.h1>
          <motion.p variants={fadeUp} className="max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg safe-copy">
            The eighteen-stage Yogic River is the master learning architecture. This daily sequence is the session architecture:
            how to begin, purify, move, breathe, meditate, close, and integrate without turning advanced knowledge into unsafe intensity.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
            <Link href="/knowledge-wings" className="rounded-full border border-primary/40 bg-primary/10 px-5 py-2.5 text-xs uppercase tracking-widest text-primary transition hover:bg-primary/15 safe-tap-target safe-copy">
              Back to Knowledge Wings
            </Link>
            <Link href="/prana-vidya" className="rounded-full border border-white/10 bg-white/[0.025] px-5 py-2.5 text-xs uppercase tracking-widest text-muted-foreground transition hover:border-primary/20 hover:text-foreground safe-tap-target safe-copy">
              Prana Vidya Deep Dive
            </Link>
          </motion.div>
        </motion.div>
      </section>

      <div className="container mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 min-w-0">
        <section className="mb-14 sm:mb-20">
          <SafetyScopeNotice variant="full" id="daily-sadhana-safety-scope" />
        </section>

        <section className="mb-14 sm:mb-20">
          <SectionHeading eyebrow="Operating Principles" title="The daily path is sequential, grounded, and integrative" />
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4 min-w-0">
            {DAILY_SADHANA_PRINCIPLES.map((item, index) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: index * 0.04 }}
                className="rounded-3xl border border-primary/12 bg-card/35 p-5 safe-card min-w-0"
              >
                <div className="mb-4 flex h-8 w-8 items-center justify-center rounded-full border border-primary/25 bg-primary/10 text-xs font-semibold text-primary">
                  {index + 1}
                </div>
                <h3 className="mb-3 font-serif text-lg text-foreground safe-title">{item.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground safe-copy">{item.body}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="mb-14 sm:mb-20">
          <SectionHeading eyebrow="Session Architecture" title="Twelve phases from sankalpa to living awareness" />
          <div className="space-y-5 min-w-0">
            {DAILY_SADHANA_PHASES.map((phase, index) => (
              <motion.article
                key={phase.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: Math.min(index * 0.035, 0.28) }}
                className="rounded-[2rem] border border-white/8 bg-gradient-to-br from-card/40 via-background to-primary/[0.035] p-5 sm:p-6 safe-card min-w-0"
              >
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between min-w-0">
                  <div className="min-w-0">
                    <div className="mb-2 flex flex-wrap items-center gap-2">
                      <span className="rounded-full border border-primary/20 bg-primary/8 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-primary/75 safe-copy">
                        Phase {String(phase.num).padStart(2, "0")}
                      </span>
                      <span className={`rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-widest ${safetyTone[phase.safety]}`}>
                        {phase.safety}
                      </span>
                      <span className="rounded-full border border-white/10 bg-white/[0.025] px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground safe-copy">
                        {phase.duration}
                      </span>
                    </div>
                    <h3 className="font-serif text-2xl text-foreground safe-title">{phase.title}</h3>
                    <p className="mt-1 text-sm italic text-primary/55 safe-copy">{phase.sanskrit}</p>
                  </div>
                  <p className="max-w-xl text-sm leading-relaxed text-foreground/70 safe-copy">{phase.essence}</p>
                </div>

                <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4 min-w-0">
                  <InfoBlock label="Practice" value={phase.practice} />
                  <InfoBlock label="Purpose" value={phase.purpose} />
                  <InfoBlock label="Upgrade Path" value={phase.upgradePath} />
                  <InfoBlock label="Boundary" value={phase.boundary} tone="warn" />
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {phase.riverLinks.map((link) => (
                    <span key={link} className="rounded-full border border-white/10 bg-white/[0.025] px-3 py-1 text-[10px] uppercase tracking-widest text-muted-foreground safe-copy">
                      {link}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="mb-14 grid gap-5 lg:grid-cols-[1.1fr_0.9fr] sm:mb-20 min-w-0">
          <div className="rounded-[2rem] border border-primary/15 bg-gradient-to-b from-primary/[0.07] to-transparent p-6 sm:p-10 safe-card min-w-0">
            <SectionHeading eyebrow="Practice Templates" title="Choose the current that matches the day" compact />
            <div className="grid gap-3 md:grid-cols-2 min-w-0">
              {DAILY_SADHANA_TEMPLATES.map((template) => (
                <div key={template.title} className="rounded-2xl border border-white/8 bg-white/[0.025] p-4 min-w-0">
                  <h3 className="mb-2 font-serif text-lg text-foreground safe-title">{template.title}</h3>
                  <p className="text-sm leading-relaxed text-foreground/72 safe-copy">{template.body}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-amber-600/20 bg-amber-950/10 p-6 sm:p-8 safe-card min-w-0">
            <div className="mb-4 text-[10px] font-semibold uppercase tracking-widest text-amber-300/70 safe-copy">Protected Boundary</div>
            <h2 className="mb-4 font-serif text-2xl text-foreground safe-title">Daily does not mean casual access to advanced practice.</h2>
            <div className="space-y-3">
              {DAILY_SADHANA_BOUNDARIES.map((boundary) => (
                <p key={boundary} className="rounded-2xl border border-destructive/18 bg-destructive/[0.035] p-4 text-sm leading-relaxed text-foreground/72 safe-card safe-copy">
                  {boundary}
                </p>
              ))}
            </div>
          </div>
        </section>

        <section className="rounded-[2rem] border border-white/8 bg-card/30 p-6 text-center sm:p-10 safe-card min-w-0">
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-primary/55 safe-copy">Final Integration</p>
          <h2 className="mx-auto max-w-3xl font-serif text-2xl text-foreground sm:text-3xl safe-title">
            The measure of daily sadhana is not how intense the session was, but how cleanly awareness enters the next action.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-muted-foreground safe-copy">
            A correct daily sequence leaves the body steadier, prana smoother, speech cleaner, work more honest, and the heart more humble.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link href="/command-temple" className="rounded-full border border-primary/40 bg-primary/10 px-5 py-2.5 text-xs uppercase tracking-widest text-primary transition hover:bg-primary/15 safe-tap-target safe-copy">
              See the Practice River
            </Link>
            <Link href="/evolution-engine" className="rounded-full border border-white/10 bg-white/[0.025] px-5 py-2.5 text-xs uppercase tracking-widest text-muted-foreground transition hover:border-primary/20 hover:text-foreground safe-tap-target safe-copy">
              Lifetime Evolution
            </Link>
          </div>
        </section>
      </div>
    </article>
  );
}

function SectionHeading({ eyebrow, title, compact = false }: { eyebrow: string; title: string; compact?: boolean }) {
  return (
    <div className={compact ? "mb-6" : "mb-8"}>
      <div className="mb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-primary/55 safe-copy">{eyebrow}</div>
      <h2 className="font-serif text-2xl text-foreground sm:text-3xl safe-title">{title}</h2>
      <div className="mt-4 h-[1px] w-20 bg-primary/35" />
    </div>
  );
}

function InfoBlock({ label, value, tone = "default" }: { label: string; value: string; tone?: "default" | "warn" }) {
  return (
    <div className={`rounded-2xl border p-4 min-w-0 ${tone === "warn" ? "border-amber-600/18 bg-amber-950/10" : "border-white/8 bg-white/[0.025]"}`}>
      <div className={`mb-2 text-[10px] font-semibold uppercase tracking-widest safe-copy ${tone === "warn" ? "text-amber-300/70" : "text-primary/50"}`}>
        {label}
      </div>
      <p className="text-sm leading-relaxed text-foreground/72 safe-copy">{value}</p>
    </div>
  );
}
