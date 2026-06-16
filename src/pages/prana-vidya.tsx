import { motion } from "framer-motion";
import { Link } from "wouter";
import {
  ADVANCED_PRACTICE_FAMILIES,
  ADVANCED_TECHNIQUE_AUDIT,
  ELITE_ABSORPTION_CANONICAL_FLOW,
  ELITE_ABSORPTION_CANONICAL_LINE,
  ELITE_ABSORPTION_DAILY_SPINE,
  ELITE_ABSORPTION_PROTECTED_SPINE,
  ELITE_ABSORPTION_SEQUENCE,
  PRANA_VIDYA_DAILY_SEQUENCE,
  PRANA_VIDYA_FORMULA,
  PRANA_VIDYA_PHASES,
  PRANA_VIDYA_PROTECTED_TOPICS,
  type PranaVidyaSafety,
} from "@/data/prana-vidya-sequence";
import { SafetyScopeNotice } from "@/components/safety-scope-notice";

const safetyTone: Record<PranaVidyaSafety, string> = {
  "Beginner-Safe": "border-emerald-700/20 bg-emerald-900/10 text-emerald-300/80",
  "Steady Practice": "border-primary/20 bg-primary/[0.06] text-primary/80",
  "Teacher-Guided": "border-amber-600/25 bg-amber-900/10 text-amber-300/80",
  "Do-Not-DIY": "border-destructive/30 bg-destructive/[0.06] text-destructive/85",
  "Doctrine + Caution": "border-violet-600/25 bg-violet-950/10 text-violet-200/80",
};

const practiceTone: Record<"daily" | "intermediate" | "teacher" | "knowledge", string> = {
  daily: "border-emerald-700/20 bg-emerald-900/10 text-emerald-300/85",
  intermediate: "border-primary/20 bg-primary/[0.06] text-primary/85",
  teacher: "border-amber-600/25 bg-amber-950/10 text-amber-300/85",
  knowledge: "border-destructive/25 bg-destructive/[0.045] text-destructive/85",
};

const practiceToneLabel: Record<"daily" | "intermediate" | "teacher" | "knowledge", string> = {
  daily: "Daily-Safe",
  intermediate: "Practice with Care",
  teacher: "Teacher-Guided",
  knowledge: "Knowledge-Only",
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function PranaVidya() {
  return (
    <article className="min-h-screen min-w-0 overflow-x-hidden">
      <section className="relative overflow-hidden border-b border-white/[0.05] pb-20 pt-20 sm:pt-28">
        <div className="pointer-events-none absolute inset-0">
          <div
            className="absolute left-1/2 top-0 h-[460px] w-[760px] -translate-x-1/2 rounded-full opacity-[0.09]"
            style={{ background: "radial-gradient(ellipse at center, #cca84e 0%, transparent 68%)", filter: "blur(82px)" }}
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
            Prana Vidya Sequence
          </motion.p>
          <motion.h1 variants={fadeUp} className="mb-6 font-serif text-4xl leading-[1.08] text-foreground sm:text-5xl md:text-6xl safe-title">
            From breath regulation to pranic sealing,
            <span className="text-primary italic"> from sealing to living awareness.</span>
          </motion.h1>
          <motion.p variants={fadeUp} className="max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg safe-copy">
            This module gives the elite sequence-wise architecture of pranayama, bandha, mudra, mantra/nada, pratyahara,
            dharana, dhyana, samadhi, and integration. It is deep knowledge for understanding the map — not a public manual
            for advanced retention, kundalini activation, or protected kriya.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
            <Link href="/knowledge-wings" className="rounded-full border border-primary/40 bg-primary/10 px-5 py-2.5 text-xs uppercase tracking-widest text-primary transition hover:bg-primary/15 safe-tap-target safe-copy">
              Back to Knowledge Wings
            </Link>
            <Link href="/command-temple" className="rounded-full border border-white/10 bg-white/[0.025] px-5 py-2.5 text-xs uppercase tracking-widest text-muted-foreground transition hover:border-primary/20 hover:text-foreground safe-tap-target safe-copy">
              Practice Safety Lanes
            </Link>
          </motion.div>
        </motion.div>
      </section>

      <div className="container mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 min-w-0">
        <section className="mb-14 sm:mb-20">
          <SafetyScopeNotice variant="full" id="prana-vidya-safety-scope" />
        </section>

        <section className="mb-14 sm:mb-20">
          <SectionHeading eyebrow="Core Formula" title="The sequence is powerful because every layer has a different job" />
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5 min-w-0">
            {PRANA_VIDYA_FORMULA.map((item, index) => (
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
          <SectionHeading eyebrow="Audit Layer" title="Duplicates merged: powerful practices without inflated counting" />
          <div className="grid gap-4 lg:grid-cols-2 min-w-0">
            {ADVANCED_TECHNIQUE_AUDIT.map((cluster) => (
              <motion.article
                key={cluster.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                className="rounded-[1.75rem] border border-white/8 bg-card/35 p-5 safe-card min-w-0"
              >
                <h3 className="font-serif text-xl text-foreground safe-title">{cluster.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground safe-copy">{cluster.insight}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {cluster.items.map((item) => (
                    <span key={item} className="rounded-full border border-primary/15 bg-primary/[0.04] px-3 py-1 text-[10px] uppercase tracking-widest text-primary/70 safe-copy">
                      {item}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="mb-14 sm:mb-20">
          <SectionHeading eyebrow="Filtered Practice Families" title="Actual techniques from pranayama onward — states removed, variants grouped" />
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3 min-w-0">
            {ADVANCED_PRACTICE_FAMILIES.map((item) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                className="rounded-[1.75rem] border border-white/8 bg-gradient-to-br from-card/40 via-background to-primary/[0.025] p-5 safe-card min-w-0"
              >
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-white/10 bg-white/[0.025] px-3 py-1 text-[10px] uppercase tracking-widest text-muted-foreground safe-copy">
                    {item.family}
                  </span>
                  <span className={`rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-widest ${practiceTone[item.tone]}`}>
                    {practiceToneLabel[item.tone]}
                  </span>
                </div>
                <h3 className="font-serif text-xl text-foreground safe-title">{item.title}</h3>
                <p className="mt-1 text-xs italic text-primary/55 safe-copy">{item.sanskrit}</p>
                <div className="mt-4 space-y-3">
                  <MiniInfo label="Role" value={item.role} />
                  <MiniInfo label="Merge Logic" value={item.mergeNote} />
                  <MiniInfo label="Absorption Value" value={item.absorptionValue} />
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="mb-14 sm:mb-20">
          <SectionHeading eyebrow="Elite Absorption Spine" title="Powerful sequence aimed at pratyahara, dharana, dhyana, and samadhi-readiness" />
          <div className="mb-6 rounded-[2rem] border border-primary/16 bg-primary/[0.045] p-5 sm:p-6 safe-card min-w-0">
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-primary/70 safe-copy">
              Canonical Flow · no extra stage added
            </p>
            <p className="text-sm leading-relaxed text-foreground/80 safe-copy">{ELITE_ABSORPTION_CANONICAL_LINE}</p>
            <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-3 min-w-0">
              {ELITE_ABSORPTION_CANONICAL_FLOW.map((item) => (
                <div key={item.num} className="rounded-2xl border border-white/8 bg-background/30 p-4 min-w-0">
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full border border-primary/25 bg-primary/10 text-[10px] font-semibold text-primary">
                      {item.num}
                    </span>
                    <span className={`rounded-full border px-2.5 py-1 text-[9px] font-semibold uppercase tracking-widest ${item.safety === "Daily-Safe" ? practiceTone.daily : item.safety === "Teacher-Guided" ? practiceTone.teacher : practiceTone.knowledge}`}>
                      {item.safety}
                    </span>
                  </div>
                  <h3 className="font-serif text-lg text-foreground safe-title">{item.technique}</h3>
                  <p className="mt-1 text-[11px] uppercase tracking-widest text-primary/55 safe-copy">{item.stageHome}</p>
                  <p className="mt-3 text-xs leading-relaxed text-muted-foreground safe-copy">{item.role}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-4 min-w-0">
            {ELITE_ABSORPTION_SEQUENCE.map((step, index) => (
              <motion.article
                key={step.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: Math.min(index * 0.035, 0.22) }}
                className="rounded-[2rem] border border-primary/12 bg-gradient-to-r from-primary/[0.055] via-card/35 to-background p-5 sm:p-6 safe-card min-w-0"
              >
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between min-w-0">
                  <div className="min-w-0">
                    <div className="mb-2 flex flex-wrap items-center gap-2">
                      <span className="rounded-full border border-primary/20 bg-primary/8 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-primary/75 safe-copy">
                        Absorption Step {String(step.num).padStart(2, "0")}
                      </span>
                      <span className={`rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-widest ${practiceTone[step.tone]}`}>
                        {practiceToneLabel[step.tone]}
                      </span>
                    </div>
                    <h3 className="font-serif text-2xl text-foreground safe-title">{step.title}</h3>
                    <p className="mt-1 text-sm italic text-primary/55 safe-copy">{step.sanskrit}</p>
                  </div>
                  <p className="max-w-xl text-sm leading-relaxed text-foreground/70 safe-copy">{step.job}</p>
                </div>
                <div className="mt-5 grid gap-4 md:grid-cols-3 min-w-0">
                  <InfoBlock label="Practice Logic" value={step.practiceLogic} />
                  <InfoBlock label="Why Powerful" value={step.whyPowerful} />
                  <InfoBlock label="Safety Gate" value={step.safetyGate} tone="warn" />
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="mb-14 grid gap-5 lg:grid-cols-2 sm:mb-20 min-w-0">
          <div className="rounded-[2rem] border border-emerald-700/20 bg-emerald-950/10 p-6 sm:p-8 safe-card min-w-0">
            <SectionHeading eyebrow="Daily-Safe Version" title="Absorption spine that can sit inside daily routine" compact />
            <div className="space-y-3">
              {ELITE_ABSORPTION_DAILY_SPINE.map((step, index) => (
                <div key={step} className="flex gap-3 rounded-2xl border border-white/8 bg-white/[0.025] p-4 min-w-0">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-emerald-500/25 bg-emerald-500/10 text-[10px] font-semibold text-emerald-300">
                    {index + 1}
                  </span>
                  <p className="text-sm leading-relaxed text-foreground/75 safe-copy">{step}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[2rem] border border-destructive/20 bg-destructive/[0.035] p-6 sm:p-8 safe-card min-w-0">
            <SectionHeading eyebrow="Protected Power Spine" title="Keep visible for knowledge, not public technique instruction" compact />
            <div className="space-y-3">
              {ELITE_ABSORPTION_PROTECTED_SPINE.map((step) => (
                <div key={step} className="rounded-2xl border border-destructive/18 bg-background/30 p-4 text-sm leading-relaxed text-foreground/75 safe-copy">
                  {step}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mb-14 sm:mb-20">
          <SectionHeading eyebrow="Elite Sequence" title="Fourteen phases from right view to living awareness" />
          <div className="space-y-5 min-w-0">
            {PRANA_VIDYA_PHASES.map((phase, index) => (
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
                    </div>
                    <h3 className="font-serif text-2xl text-foreground safe-title">{phase.title}</h3>
                    <p className="mt-1 text-sm italic text-primary/55 safe-copy">{phase.sanskrit}</p>
                  </div>
                  <p className="max-w-xl text-sm leading-relaxed text-foreground/70 safe-copy">{phase.essence}</p>
                </div>

                <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4 min-w-0">
                  <InfoBlock label="Purpose" value={phase.purpose} />
                  <InfoBlock label="Safe Understanding" value={phase.safeUnderstanding} />
                  <InfoBlock label="Deep Knowledge" value={phase.deepKnowledge} />
                  <InfoBlock label="Protected Boundary" value={phase.protectedBoundary} tone="warn" />
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {phase.linksTo.map((link) => (
                    <span key={link} className="rounded-full border border-white/10 bg-white/[0.025] px-3 py-1 text-[10px] uppercase tracking-widest text-muted-foreground safe-copy">
                      {link}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="mb-14 grid gap-5 lg:grid-cols-[0.9fr_1.1fr] sm:mb-20 min-w-0">
          <div className="rounded-[2rem] border border-amber-600/20 bg-amber-950/10 p-6 sm:p-8 safe-card min-w-0">
            <div className="mb-4 text-[10px] font-semibold uppercase tracking-widest text-amber-300/70 safe-copy">Protected Knowledge</div>
            <h2 className="mb-4 font-serif text-2xl text-foreground safe-title">Visible for understanding. Not public practice instruction.</h2>
            <p className="text-sm leading-relaxed text-foreground/70 safe-copy">
              Sadhana OS includes advanced and exotic knowledge so the map is honest, but it refuses unsafe technique disclosure.
              These topics require qualified guidance, stable preparation, and non-attachment.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 min-w-0">
            {PRANA_VIDYA_PROTECTED_TOPICS.map((topic) => (
              <div key={topic} className="rounded-2xl border border-destructive/18 bg-destructive/[0.035] p-4 text-sm leading-relaxed text-foreground/72 safe-card safe-copy">
                {topic}
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-[2rem] border border-primary/15 bg-gradient-to-b from-primary/[0.07] to-transparent p-6 sm:p-10 safe-card min-w-0">
          <SectionHeading eyebrow="Daily Version" title="A serious but balanced daily current" compact />
          <div className="grid gap-3 md:grid-cols-2 min-w-0">
            {PRANA_VIDYA_DAILY_SEQUENCE.map((step, index) => (
              <div key={step} className="flex gap-3 rounded-2xl border border-white/8 bg-white/[0.025] p-4 min-w-0">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-primary/25 bg-primary/10 text-[10px] font-semibold text-primary">
                  {index + 1}
                </span>
                <p className="text-sm leading-relaxed text-foreground/75 safe-copy">{step}</p>
              </div>
            ))}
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

function MiniInfo({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/8 bg-white/[0.025] p-3 min-w-0">
      <div className="mb-1 text-[9px] font-semibold uppercase tracking-widest text-primary/50 safe-copy">{label}</div>
      <p className="text-xs leading-relaxed text-foreground/70 safe-copy">{value}</p>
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
