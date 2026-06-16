import { motion } from "framer-motion";
import { Link } from "wouter";
import { SafetyScopeNotice } from "@/components/safety-scope-notice";
import {
  ADHIKARA_PRINCIPLES,
  DIAGNOSTIC_PROMPTS,
  PRACTICE_LANES,
  READINESS_LEVELS,
  RED_FLAG_SIGNALS,
  type PracticeLane,
  type ReadinessBand,
} from "@/data/adhikara-readiness";

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0 },
};

const bandTone: Record<ReadinessBand, string> = {
  Foundation: "border-emerald-400/20 bg-emerald-400/8 text-emerald-200/85",
  Stabilization: "border-sky-400/20 bg-sky-400/8 text-sky-200/85",
  "Inner Practice": "border-violet-400/20 bg-violet-400/8 text-violet-200/85",
  "Teacher-Guided": "border-amber-400/20 bg-amber-400/8 text-amber-200/85",
  Protected: "border-destructive/25 bg-destructive/8 text-destructive-foreground/85",
};

const laneTone: Record<PracticeLane["status"], string> = {
  Open: "border-emerald-400/20 bg-emerald-400/8 text-emerald-200/85",
  Conditional: "border-sky-400/20 bg-sky-400/8 text-sky-200/85",
  "Teacher-Guided": "border-amber-400/20 bg-amber-400/8 text-amber-200/85",
  "Do-Not-DIY": "border-destructive/25 bg-destructive/8 text-destructive-foreground/85",
};

export default function AdhikaraReadiness() {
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
            Adhikara / Readiness System
          </motion.p>
          <motion.h1 variants={fadeUp} className="mb-6 font-serif text-4xl leading-[1.08] text-foreground sm:text-5xl md:text-6xl safe-title">
            Match the method to the vessel before increasing
            <span className="text-primary italic"> spiritual current.</span>
          </motion.h1>
          <motion.p variants={fadeUp} className="max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg safe-copy">
            Adhikara means rightful readiness: the capacity to receive a teaching or practice without distortion. This module turns Sadhana OS into a safer gatekeeping system for pranayama, bandha, mudra, kriya, tantra, siddhis, kundalini-adjacent language, and deep meditation.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
            <Link href="/knowledge-wings" className="rounded-full border border-primary/40 bg-primary/10 px-5 py-2.5 text-xs uppercase tracking-widest text-primary transition hover:bg-primary/15 safe-tap-target safe-copy">
              Back to Knowledge Wings
            </Link>
            <Link href="/daily-sadhana" className="rounded-full border border-white/10 bg-white/[0.025] px-5 py-2.5 text-xs uppercase tracking-widest text-muted-foreground transition hover:border-primary/20 hover:text-foreground safe-tap-target safe-copy">
              Daily Sadhana
            </Link>
            <Link href="/prana-vidya" className="rounded-full border border-white/10 bg-white/[0.025] px-5 py-2.5 text-xs uppercase tracking-widest text-muted-foreground transition hover:border-primary/20 hover:text-foreground safe-tap-target safe-copy">
              Prana Vidya
            </Link>
          </motion.div>
        </motion.div>
      </section>

      <div className="container mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 min-w-0">
        <section className="mb-14 sm:mb-20">
          <SafetyScopeNotice variant="full" id="adhikara-safety-scope" />
        </section>

        <section className="mb-14 sm:mb-20">
          <SectionHeading eyebrow="Operating Principles" title="Readiness protects depth from becoming harm" />
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4 min-w-0">
            {ADHIKARA_PRINCIPLES.map((item, index) => (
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
          <SectionHeading eyebrow="Seven Readiness Levels" title="The seeker moves from orientation to protected doctrine" />
          <div className="space-y-5 min-w-0">
            {READINESS_LEVELS.map((level, index) => (
              <motion.article
                key={level.id}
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
                        Level {String(level.num).padStart(2, "0")}
                      </span>
                      <span className={`rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-widest ${bandTone[level.band]}`}>
                        {level.band}
                      </span>
                    </div>
                    <h3 className="font-serif text-2xl text-foreground safe-title">{level.title}</h3>
                    <p className="mt-1 text-sm italic text-primary/55 safe-copy">{level.subtitle}</p>
                  </div>
                  <p className="max-w-xl text-sm leading-relaxed text-foreground/70 safe-copy">{level.essence}</p>
                </div>

                <div className="mt-6 grid gap-4 lg:grid-cols-3 min-w-0">
                  <ListBlock label="Signs" items={level.signs} />
                  <ListBlock label="Suitable" items={level.suitable} />
                  <ListBlock label="Avoid for now" items={level.avoid} tone="warn" />
                </div>

                <div className="mt-5 rounded-2xl border border-primary/12 bg-primary/[0.04] p-4 min-w-0">
                  <div className="mb-2 text-[10px] font-semibold uppercase tracking-widest text-primary/55 safe-copy">Next Gate</div>
                  <p className="text-sm leading-relaxed text-foreground/75 safe-copy">{level.nextGate}</p>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {level.riverLinks.map((link) => (
                    <span key={link} className="rounded-full border border-white/10 bg-white/[0.025] px-3 py-1 text-[10px] uppercase tracking-widest text-muted-foreground safe-copy">
                      {link}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="mb-14 grid gap-5 lg:grid-cols-[1fr_1fr] sm:mb-20 min-w-0">
          <div className="rounded-[2rem] border border-primary/15 bg-gradient-to-b from-primary/[0.07] to-transparent p-6 sm:p-8 safe-card min-w-0">
            <SectionHeading eyebrow="Practice Lanes" title="Four lanes prevent unsafe flattening" compact />
            <div className="space-y-4">
              {PRACTICE_LANES.map((lane) => (
                <div key={lane.title} className="rounded-2xl border border-white/8 bg-white/[0.025] p-4 min-w-0">
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <h3 className="font-serif text-lg text-foreground safe-title">{lane.title}</h3>
                    <span className={`rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest ${laneTone[lane.status]}`}>
                      {lane.status}
                    </span>
                  </div>
                  <p className="mb-3 text-sm leading-relaxed text-foreground/72 safe-copy">{lane.summary}</p>
                  <div className="mb-3 flex flex-wrap gap-2">
                    {lane.examples.map((example) => (
                      <span key={example} className="rounded-full border border-white/10 bg-background/40 px-3 py-1 text-[10px] uppercase tracking-widest text-muted-foreground safe-copy">
                        {example}
                      </span>
                    ))}
                  </div>
                  <p className="text-xs leading-relaxed text-primary/65 safe-copy">Gate: {lane.gate}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-amber-600/20 bg-amber-950/10 p-6 sm:p-8 safe-card min-w-0">
            <SectionHeading eyebrow="Diagnostic Prompts" title="The after-effect reveals readiness" compact />
            <div className="space-y-4">
              {DIAGNOSTIC_PROMPTS.map((prompt) => (
                <div key={prompt.title} className="rounded-2xl border border-white/8 bg-white/[0.025] p-4 min-w-0">
                  <h3 className="mb-2 font-serif text-lg text-foreground safe-title">{prompt.title}</h3>
                  <p className="mb-2 text-sm leading-relaxed text-foreground/80 safe-copy">{prompt.question}</p>
                  <p className="text-xs leading-relaxed text-muted-foreground safe-copy">{prompt.interpretation}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mb-14 rounded-[2rem] border border-destructive/20 bg-destructive/[0.035] p-6 sm:p-8 safe-card min-w-0">
          <div className="mb-4 text-[10px] font-semibold uppercase tracking-widest text-destructive-foreground/75 safe-copy">Red-Flag Signals</div>
          <h2 className="mb-4 font-serif text-2xl text-foreground safe-title">Decrease intensity and seek qualified support when destabilization appears.</h2>
          <div className="grid gap-3 md:grid-cols-2">
            {RED_FLAG_SIGNALS.map((signal) => (
              <p key={signal} className="rounded-2xl border border-destructive/18 bg-background/35 p-4 text-sm leading-relaxed text-foreground/72 safe-card safe-copy">
                {signal}
              </p>
            ))}
          </div>
        </section>

        <section className="rounded-[2rem] border border-white/8 bg-card/30 p-6 text-center sm:p-10 safe-card min-w-0">
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-primary/55 safe-copy">Final Measure</p>
          <h2 className="mx-auto max-w-3xl font-serif text-2xl text-foreground sm:text-3xl safe-title">
            A practice is right when it increases clarity, humility, responsibility, and living awareness — not when it merely feels powerful.
          </h2>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/command-temple" className="rounded-full border border-primary/35 bg-primary/10 px-5 py-2.5 text-xs uppercase tracking-widest text-primary transition hover:bg-primary/15 safe-tap-target safe-copy">
              Practice Safety
            </Link>
            <Link href="/knowledge-wings" className="rounded-full border border-white/10 bg-white/[0.025] px-5 py-2.5 text-xs uppercase tracking-widest text-muted-foreground transition hover:border-primary/20 hover:text-foreground safe-tap-target safe-copy">
              Knowledge Wings
            </Link>
          </div>
        </section>
      </div>
    </article>
  );
}

function SectionHeading({ eyebrow, title, compact = false }: { eyebrow: string; title: string; compact?: boolean }) {
  return (
    <div className={compact ? "mb-5" : "mb-8"}>
      <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-primary/55 safe-copy">{eyebrow}</p>
      <h2 className="font-serif text-2xl text-foreground sm:text-3xl safe-title">{title}</h2>
    </div>
  );
}

function ListBlock({ label, items, tone = "normal" }: { label: string; items: string[]; tone?: "normal" | "warn" }) {
  return (
    <div className={`rounded-2xl border p-4 min-w-0 ${tone === "warn" ? "border-amber-600/18 bg-amber-950/10" : "border-white/8 bg-white/[0.025]"}`}>
      <div className={`mb-3 text-[10px] font-semibold uppercase tracking-widest safe-copy ${tone === "warn" ? "text-amber-300/70" : "text-primary/55"}`}>
        {label}
      </div>
      <div className="space-y-2">
        {items.map((item) => (
          <p key={item} className="text-sm leading-relaxed text-foreground/72 safe-copy">
            {item}
          </p>
        ))}
      </div>
    </div>
  );
}
