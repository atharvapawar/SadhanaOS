import { motion } from "framer-motion";
import { Link } from "wouter";
import { SafetyScopeNotice } from "@/components/safety-scope-notice";
import {
  ANTARAYA_OBSTACLES,
  ANTARAYA_PRINCIPLES,
  ANTARAYA_PROTOCOLS,
  CONSEQUENCE_SIGNALS,
  type ObstacleTone,
  type RemedyLane,
} from "@/data/antaraya-obstacles";

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0 },
};

const toneClass: Record<ObstacleTone, string> = {
  Body: "border-emerald-400/20 bg-emerald-400/8 text-emerald-200/85",
  Energy: "border-amber-400/20 bg-amber-400/8 text-amber-200/85",
  Mind: "border-sky-400/20 bg-sky-400/8 text-sky-200/85",
  Conduct: "border-rose-400/20 bg-rose-400/8 text-rose-200/85",
  Stage: "border-violet-400/20 bg-violet-400/8 text-violet-200/85",
};

const laneClass: Record<RemedyLane, string> = {
  "Rest + Support": "border-emerald-400/25 bg-emerald-400/8 text-emerald-200/90",
  "Simplify Practice": "border-primary/25 bg-primary/8 text-primary/90",
  "Ethical Repair": "border-amber-400/25 bg-amber-400/8 text-amber-200/90",
  "Study + Inquiry": "border-sky-400/25 bg-sky-400/8 text-sky-200/90",
  "Teacher Guidance": "border-violet-400/25 bg-violet-400/8 text-violet-200/90",
};

export default function AntarayaObstacles() {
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
            Antaraya Map · Patanjali Obstacles
          </motion.p>
          <motion.h1 variants={fadeUp} className="mb-6 font-serif text-4xl leading-[1.08] text-foreground sm:text-5xl md:text-6xl safe-title">
            Obstacles are not failure — they are
            <span className="text-primary italic"> diagnostic signals.</span>
          </motion.h1>
          <motion.p variants={fadeUp} className="max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg safe-copy">
            This chamber translates Patanjali&apos;s nine antaraya into modern seeker language: illness, dullness, doubt, carelessness, laziness, sensory pull, false perception, inability to reach a stage, and instability after reaching it.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
            <Link href="/knowledge-wings" className="rounded-full border border-primary/40 bg-primary/10 px-5 py-2.5 text-xs uppercase tracking-widest text-primary transition hover:bg-primary/15 safe-tap-target safe-copy">
              Back to Knowledge Wings
            </Link>
            <Link href="/adhikara-readiness" className="rounded-full border border-white/10 bg-white/[0.025] px-5 py-2.5 text-xs uppercase tracking-widest text-muted-foreground transition hover:border-primary/20 hover:text-foreground safe-tap-target safe-copy">
              Readiness System
            </Link>
            <Link href="/spiritual-experiences" className="rounded-full border border-white/10 bg-white/[0.025] px-5 py-2.5 text-xs uppercase tracking-widest text-muted-foreground transition hover:border-primary/20 hover:text-foreground safe-tap-target safe-copy">
              Experience Map
            </Link>
          </motion.div>
        </motion.div>
      </section>

      <div className="container mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 min-w-0">
        <section className="mb-14 sm:mb-20">
          <SafetyScopeNotice variant="full" id="antaraya-safety-scope" />
        </section>

        <section className="mb-14 sm:mb-20">
          <SectionHeading eyebrow="Diagnostic Principles" title="Do not add intensity before you understand the obstruction" />
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4 min-w-0">
            {ANTARAYA_PRINCIPLES.map((item, index) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: index * 0.04 }}
                className="rounded-3xl border border-primary/12 bg-card/35 p-5 safe-card min-w-0"
              >
                <h3 className="mb-3 font-serif text-lg text-foreground safe-title">{item.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground safe-copy">{item.body}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="mb-14 sm:mb-20">
          <SectionHeading eyebrow="Nine Antarayas" title="The obstacle map from body to stage-instability" />
          <div className="space-y-5">
            {ANTARAYA_OBSTACLES.map((obstacle, index) => (
              <motion.article
                key={obstacle.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-45px" }}
                transition={{ delay: index * 0.025 }}
                className="rounded-[2rem] border border-white/10 bg-card/35 p-5 sm:p-6 safe-card min-w-0"
              >
                <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0">
                    <div className="mb-2 flex flex-wrap gap-2">
                      <span className="rounded-full border border-primary/20 bg-primary/8 px-3 py-1 text-[10px] uppercase tracking-widest text-primary/85 safe-copy">
                        {String(obstacle.number).padStart(2, "0")}
                      </span>
                      <span className={`rounded-full border px-3 py-1 text-[10px] uppercase tracking-widest safe-copy ${toneClass[obstacle.tone]}`}>
                        {obstacle.tone}
                      </span>
                      <span className={`rounded-full border px-3 py-1 text-[10px] uppercase tracking-widest safe-copy ${laneClass[obstacle.remedyLane]}`}>
                        {obstacle.remedyLane}
                      </span>
                    </div>
                    <h3 className="font-serif text-2xl text-foreground safe-title">{obstacle.title}</h3>
                    <p className="mt-1 text-xs uppercase tracking-[0.22em] text-primary/55 safe-copy">{obstacle.sanskrit}</p>
                  </div>
                </div>
                <p className="mb-5 text-sm leading-relaxed text-muted-foreground sm:text-base safe-copy">{obstacle.essence}</p>
                <div className="grid gap-4 lg:grid-cols-4 min-w-0">
                  <InfoList title="Modern expression" items={obstacle.modernExpression} />
                  <InfoList title="Not the same as" items={obstacle.notTheSameAs} />
                  <InfoList title="Wise response" items={obstacle.wiseResponse} />
                  <InfoList title="Avoid" items={obstacle.avoid} />
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {obstacle.riverLinks.map((link) => (
                    <span key={link} className="rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5 text-[11px] uppercase tracking-widest text-muted-foreground safe-copy">
                      {link}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="mb-14 sm:mb-20">
          <SectionHeading eyebrow="Consequence Signals" title="When an obstacle begins disturbing the whole system" />
          <div className="grid gap-4 md:grid-cols-2 min-w-0">
            {CONSEQUENCE_SIGNALS.map((signal) => (
              <article key={signal.sanskrit} className="rounded-3xl border border-white/10 bg-card/35 p-5 safe-card min-w-0">
                <p className="mb-2 text-[10px] uppercase tracking-[0.22em] text-primary/60 safe-copy">{signal.sanskrit}</p>
                <h3 className="mb-3 font-serif text-xl text-foreground safe-title">{signal.title}</h3>
                <p className="mb-4 text-sm leading-relaxed text-muted-foreground safe-copy">{signal.meaning}</p>
                <p className="rounded-2xl border border-primary/12 bg-primary/[0.05] p-4 text-sm leading-relaxed text-foreground/80 safe-copy">{signal.response}</p>
              </article>
            ))}
          </div>
        </section>

        <section>
          <SectionHeading eyebrow="Correction Protocols" title="Three ways to respond without over-practicing" />
          <div className="grid gap-4 md:grid-cols-3 min-w-0">
            {ANTARAYA_PROTOCOLS.map((protocol) => (
              <article key={protocol.title} className="rounded-[2rem] border border-primary/15 bg-primary/[0.045] p-5 safe-card min-w-0">
                <h3 className="mb-3 font-serif text-xl text-foreground safe-title">{protocol.title}</h3>
                <p className="mb-4 text-sm leading-relaxed text-muted-foreground safe-copy">{protocol.when}</p>
                <ul className="space-y-2 text-sm leading-relaxed text-foreground/75 safe-copy">
                  {protocol.steps.map((step) => (
                    <li key={step} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-primary/70" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-7 max-w-3xl min-w-0">
      <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-primary/55 safe-copy">{eyebrow}</p>
      <h2 className="font-serif text-3xl leading-tight text-foreground sm:text-4xl safe-title">{title}</h2>
    </div>
  );
}

function InfoList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-black/10 p-4 min-w-0">
      <h4 className="mb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-primary/55 safe-copy">{title}</h4>
      <ul className="space-y-2 text-sm leading-relaxed text-muted-foreground safe-copy">
        {items.map((item) => (
          <li key={item} className="flex gap-2">
            <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-primary/60" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
