import { motion } from "framer-motion";
import { Link } from "wouter";
import { SafetyScopeNotice } from "@/components/safety-scope-notice";
import {
  EXPERIENCE_ENTRIES,
  EXPERIENCE_PRINCIPLES,
  GROUNDING_PROTOCOLS,
  type ExperienceTone,
} from "@/data/spiritual-experiences-map";

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0 },
};

const toneClass: Record<ExperienceTone, string> = {
  Supportive: "border-emerald-400/20 bg-emerald-400/8 text-emerald-200/85",
  Neutral: "border-sky-400/20 bg-sky-400/8 text-sky-200/85",
  "Watch Carefully": "border-amber-400/20 bg-amber-400/8 text-amber-200/85",
  "Stop and Ground": "border-destructive/25 bg-destructive/8 text-destructive-foreground/85",
};

export default function SpiritualExperiences() {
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
            Spiritual Experiences Map
          </motion.p>
          <motion.h1 variants={fadeUp} className="mb-6 font-serif text-4xl leading-[1.08] text-foreground sm:text-5xl md:text-6xl safe-title">
            Experiences can guide the seeker, but they must not become
            <span className="text-primary italic"> spiritual identity.</span>
          </motion.h1>
          <motion.p variants={fadeUp} className="max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg safe-copy">
            This chamber distinguishes calmness, pranic sensation, inner light, inner sound, bliss, void, witness state, absorption, and sahaja integration. Its purpose is discernment: receive what arises, do not chase it, and know when to ground or seek support.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
            <Link href="/knowledge-wings" className="rounded-full border border-primary/40 bg-primary/10 px-5 py-2.5 text-xs uppercase tracking-widest text-primary transition hover:bg-primary/15 safe-tap-target safe-copy">
              Back to Knowledge Wings
            </Link>
            <Link href="/adhikara-readiness" className="rounded-full border border-white/10 bg-white/[0.025] px-5 py-2.5 text-xs uppercase tracking-widest text-muted-foreground transition hover:border-primary/20 hover:text-foreground safe-tap-target safe-copy">
              Readiness System
            </Link>
            <Link href="/daily-sadhana" className="rounded-full border border-white/10 bg-white/[0.025] px-5 py-2.5 text-xs uppercase tracking-widest text-muted-foreground transition hover:border-primary/20 hover:text-foreground safe-tap-target safe-copy">
              Daily Sadhana
            </Link>
          </motion.div>
        </motion.div>
      </section>

      <div className="container mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 min-w-0">
        <section className="mb-14 sm:mb-20">
          <SafetyScopeNotice variant="full" id="spiritual-experiences-safety-scope" />
        </section>

        <section className="mb-14 sm:mb-20">
          <SectionHeading eyebrow="Core Discernment" title="The map protects the seeker from over-interpretation" />
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4 min-w-0">
            {EXPERIENCE_PRINCIPLES.map((item, index) => (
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
          <SectionHeading eyebrow="Experience Spectrum" title="From calmness to living awareness" />
          <div className="space-y-5 min-w-0">
            {EXPERIENCE_ENTRIES.map((entry, index) => (
              <motion.article
                key={entry.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: Math.min(index * 0.035, 0.28) }}
                className="rounded-[2rem] border border-white/8 bg-gradient-to-br from-card/40 via-background to-primary/[0.035] p-5 sm:p-6 safe-card min-w-0"
              >
                <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between min-w-0">
                  <div className="min-w-0">
                    <div className="mb-2 flex flex-wrap items-center gap-2">
                      <span className="rounded-full border border-primary/20 bg-primary/8 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-primary/75 safe-copy">
                        {entry.layer}
                      </span>
                      <span className={`rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-widest safe-copy ${toneClass[entry.tone]}`}>
                        {entry.tone}
                      </span>
                    </div>
                    <h3 className="font-serif text-2xl text-foreground safe-title">{entry.title}</h3>
                    {entry.sanskrit ? <p className="mt-1 text-xs uppercase tracking-widest text-primary/55 safe-copy">{entry.sanskrit}</p> : null}
                  </div>
                  <div className="flex flex-wrap gap-2 lg:justify-end">
                    {entry.riverLinks.map((link) => (
                      <span key={link} className="rounded-full border border-white/10 bg-white/[0.025] px-3 py-1 text-[10px] uppercase tracking-widest text-muted-foreground safe-copy">
                        {link}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="mb-5 max-w-4xl text-sm leading-relaxed text-muted-foreground safe-copy">{entry.essence}</p>

                <div className="grid gap-4 lg:grid-cols-3 min-w-0">
                  <InfoList title="May Mean" items={entry.mayMean} />
                  <InfoList title="Do Not Assume" items={entry.doNotAssume} tone="amber" />
                  <div className="rounded-2xl border border-primary/12 bg-primary/[0.035] p-4 min-w-0">
                    <p className="mb-2 text-[10px] font-semibold uppercase tracking-widest text-primary/60 safe-copy">Safe Response</p>
                    <p className="text-sm leading-relaxed text-foreground/75 safe-copy">{entry.safeResponse}</p>
                  </div>
                </div>

                <div className="mt-4 grid gap-4 md:grid-cols-2 min-w-0">
                  <div className="rounded-2xl border border-white/8 bg-white/[0.02] p-4 min-w-0">
                    <p className="mb-2 text-[10px] font-semibold uppercase tracking-widest text-primary/50 safe-copy">Deepen By</p>
                    <p className="text-sm leading-relaxed text-muted-foreground safe-copy">{entry.deepenBy}</p>
                  </div>
                  <div className="rounded-2xl border border-amber-500/15 bg-amber-500/[0.06] p-4 min-w-0">
                    <p className="mb-2 text-[10px] font-semibold uppercase tracking-widest text-amber-300/70 safe-copy">Warning</p>
                    <p className="text-sm leading-relaxed text-foreground/75 safe-copy">{entry.warning}</p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="mb-14 sm:mb-20">
          <SectionHeading eyebrow="Grounding Protocol" title="Know when to integrate, reduce, or stop" />
          <div className="grid gap-4 md:grid-cols-3 min-w-0">
            {GROUNDING_PROTOCOLS.map((protocol, index) => (
              <motion.article
                key={protocol.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: index * 0.04 }}
                className="rounded-3xl border border-white/8 bg-card/35 p-5 safe-card min-w-0"
              >
                <h3 className="mb-3 font-serif text-xl text-foreground safe-title">{protocol.title}</h3>
                <p className="mb-4 text-sm leading-relaxed text-muted-foreground safe-copy">{protocol.when}</p>
                <ul className="space-y-2">
                  {protocol.steps.map((step) => (
                    <li key={step} className="flex gap-2 text-sm leading-relaxed text-foreground/75 safe-copy">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/70" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </section>

        <section>
          <div className="rounded-[2rem] border border-primary/18 bg-primary/[0.045] p-6 sm:p-8 min-w-0">
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-primary/60 safe-copy">Final Formula</p>
            <p className="font-serif text-2xl leading-relaxed text-foreground sm:text-3xl safe-title">
              Receive experience. Do not chase it. Test it through conduct. Ground what destabilizes. Let every state mature into humility, service, devotion, and living awareness.
            </p>
          </div>
        </section>
      </div>
    </article>
  );
}

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-7 max-w-3xl min-w-0">
      <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-primary/55 safe-copy">{eyebrow}</p>
      <h2 className="font-serif text-3xl leading-tight text-foreground sm:text-4xl safe-title">{title}</h2>
    </div>
  );
}

function InfoList({ title, items, tone = "default" }: { title: string; items: string[]; tone?: "default" | "amber" }) {
  const dot = tone === "amber" ? "bg-amber-300/80" : "bg-primary/70";
  return (
    <div className="rounded-2xl border border-white/8 bg-white/[0.02] p-4 min-w-0">
      <p className="mb-3 text-[10px] font-semibold uppercase tracking-widest text-primary/50 safe-copy">{title}</p>
      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item} className="flex gap-2 text-sm leading-relaxed text-muted-foreground safe-copy">
            <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${dot}`} />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
