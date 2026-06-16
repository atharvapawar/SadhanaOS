import { Link } from "wouter";
import { motion, type Variants } from "framer-motion";
import { SafetyScopeNotice } from "@/components/safety-scope-notice";
import {
  INNER_LADDER_PRINCIPLES,
  INNER_LADDER_BRIDGE_TECHNIQUES,
  INNER_LADDER_SAFETY_BOUNDARIES,
  INNER_LADDER_STAGES,
  INNER_LADDER_SUMMARY,
} from "@/data/inner-ladder";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 22, filter: "blur(4px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const } },
};

function safetyClass(safety: string) {
  if (safety === "Foundation") return "border-emerald-700/20 bg-emerald-900/10 text-emerald-300/80";
  if (safety === "Meditation") return "border-primary/25 bg-primary/10 text-primary";
  if (safety === "Practice with Care") return "border-orange-500/20 bg-orange-950/20 text-orange-200/80";
  if (safety === "Teacher-Guided") return "border-amber-600/20 bg-amber-900/10 text-amber-200/80";
  if (safety === "Samadhi Doctrine") return "border-amber-600/20 bg-amber-900/10 text-amber-200/80";
  return "border-red-600/20 bg-red-950/20 text-red-200/80";
}

export default function InnerLadder() {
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
          variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
        >
          <motion.div variants={fadeUp} className="mb-6 flex flex-wrap gap-3">
            <Link href="/knowledge-wings" className="rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-xs uppercase tracking-widest text-primary transition hover:bg-primary/15 safe-tap-target">
              ← Knowledge Wings
            </Link>
            <Link href="/spiritual-experiences" className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs uppercase tracking-widest text-muted-foreground transition hover:text-foreground safe-tap-target">
              Experiences Map
            </Link>
            <Link href="/consciousness-states" className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs uppercase tracking-widest text-muted-foreground transition hover:text-foreground safe-tap-target">
              Consciousness States
            </Link>
          </motion.div>

          <motion.p variants={fadeUp} className="mb-4 text-xs uppercase tracking-[0.35em] text-primary/70 safe-copy">
            Inner Ladder · Chitta → Dhyana → Samadhi → Kaivalya
          </motion.p>
          <motion.h1 variants={fadeUp} className="max-w-4xl font-serif text-4xl leading-tight text-foreground sm:text-5xl lg:text-6xl safe-title">
            From Scattered Mind to Liberation
          </motion.h1>
          <motion.p variants={fadeUp} className="mt-6 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg safe-copy">
            This ladder unifies Vyasa's five mind-states with Patanjali's dharana, dhyana, samadhi, and kaivalya arc. It is a diagnostic and contemplative map — not a ladder for egoic attainment claims.
          </motion.p>
        </motion.div>
      </section>

      <main className="container mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 min-w-0">
        <SafetyScopeNotice />

        <section className="mt-10 grid gap-4 md:grid-cols-2">
          {INNER_LADDER_PRINCIPLES.map((principle) => (
            <motion.div key={principle.title} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} className="rounded-[2rem] border border-white/10 bg-card/25 p-6 safe-card">
              <h2 className="font-serif text-xl text-foreground safe-title">{principle.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground safe-copy">{principle.body}</p>
            </motion.div>
          ))}
        </section>

        <section className="mt-16 rounded-[2.5rem] border border-primary/20 bg-gradient-to-br from-primary/[0.08] via-card/25 to-background p-6 sm:p-8 safe-card">
          <p className="text-xs uppercase tracking-[0.28em] text-primary/60 safe-copy">Bridge Technologies</p>
          <h2 className="mt-2 font-serif text-3xl text-foreground safe-title">These are overlays, not new ladder stages</h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground safe-copy">
            Trataka, Nada, Shambhavi Mudra, Khechari Mudra, Maha Bandha, and Maha Mudra sit across the river as relationship bridges. They help move from body-prana preparation into inwardness, but they do not replace the diagnostic ladder itself.
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {INNER_LADDER_BRIDGE_TECHNIQUES.map((item) => (
              <div key={item.title} className="rounded-[1.5rem] border border-white/10 bg-black/15 p-5 safe-card min-w-0">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-[0.26em] text-primary/55 safe-copy">{item.category}</p>
                    <h3 className="mt-1 font-serif text-xl text-foreground safe-title">{item.title}</h3>
                  </div>
                  <span className={`rounded-full border px-3 py-1 text-[10px] uppercase tracking-widest safe-copy ${safetyClass(item.safety)}`}>{item.safety}</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-foreground/80 safe-copy"><span className="text-primary/70">Placement:</span> {item.placement}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground safe-copy">{item.function}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground safe-copy"><span className="text-amber-200/80">Not the same as:</span> {item.notSameAs}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.relatedTerms.map((term) => (
                    <span key={term} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] text-muted-foreground safe-copy">
                      {term}
                    </span>
                  ))}
                </div>
                <p className="mt-4 text-[11px] uppercase tracking-[0.22em] text-primary/55 safe-copy">
                  Stage bridges: {item.stageAnchors.join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16 rounded-[2.5rem] border border-primary/20 bg-gradient-to-br from-primary/[0.08] via-card/25 to-background p-6 sm:p-8 safe-card">
          <p className="text-xs uppercase tracking-[0.28em] text-primary/60 safe-copy">Simple Ladder</p>
          <h2 className="mt-2 font-serif text-3xl text-foreground safe-title">The whole ascent in one breath of understanding</h2>
          <div className="mt-6 flex flex-wrap gap-2">
            {INNER_LADDER_SUMMARY.map((item, index) => (
              <span key={item} className="rounded-full border border-white/10 bg-black/15 px-3 py-1.5 text-[11px] text-muted-foreground safe-copy">
                {index + 1}. {item}
              </span>
            ))}
          </div>
        </section>

        <section className="mt-16 space-y-5">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-primary/55 safe-copy">Fourteen Inner Stages</p>
            <h2 className="mt-2 font-serif text-3xl text-foreground safe-title">From chitta-bhumi to seedless freedom</h2>
          </div>

          {INNER_LADDER_STAGES.map((stage) => (
            <motion.article
              key={stage.num}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="grid gap-5 rounded-[2rem] border border-white/10 bg-card/25 p-5 sm:p-6 lg:grid-cols-[auto,1fr] safe-card min-w-0"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-primary/10 font-serif text-xl text-primary">
                {stage.num}
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="font-serif text-2xl text-foreground safe-title">{stage.state}</h3>
                  <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[10px] uppercase tracking-widest text-muted-foreground safe-copy">{stage.sanskrit}</span>
                  <span className={`rounded-full border px-3 py-1 text-[10px] uppercase tracking-widest safe-copy ${safetyClass(stage.safety)}`}>{stage.safety}</span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-foreground/80 safe-copy">{stage.whatHappens}</p>
                <div className="mt-5 grid gap-3 md:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-black/15 p-4">
                    <p className="text-[10px] uppercase tracking-widest text-primary/55 safe-copy">Seeker experience</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground safe-copy">{stage.seekerExperience}</p>
                  </div>
                  <div className="rounded-2xl border border-emerald-700/20 bg-emerald-900/10 p-4">
                    <p className="text-[10px] uppercase tracking-widest text-emerald-300/70 safe-copy">Supportive practice</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground safe-copy">{stage.supportivePractice}</p>
                  </div>
                  <div className="rounded-2xl border border-amber-600/20 bg-amber-900/10 p-4">
                    <p className="text-[10px] uppercase tracking-widest text-amber-200/70 safe-copy">Distortion warning</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground safe-copy">{stage.distortionWarning}</p>
                  </div>
                  <div className="rounded-2xl border border-primary/15 bg-primary/[0.04] p-4">
                    <p className="text-[10px] uppercase tracking-widest text-primary/60 safe-copy">Integration key</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground safe-copy">{stage.integrationKey}</p>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {stage.stageAnchors.map((anchor) => (
                    <Link key={anchor} href={`/stage/${anchor}`} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] uppercase tracking-widest text-muted-foreground transition hover:border-primary/30 hover:text-primary safe-tap-target">
                      Stage {anchor}
                    </Link>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </section>

        <section className="mt-16 rounded-[2.5rem] border border-orange-600/20 bg-orange-950/10 p-6 sm:p-8 safe-card">
          <p className="text-xs uppercase tracking-[0.28em] text-orange-200/70 safe-copy">Safety Boundary</p>
          <h2 className="mt-2 font-serif text-3xl text-foreground safe-title">The ladder protects humility</h2>
          <div className="mt-6 grid gap-3 md:grid-cols-2">
            {INNER_LADDER_SAFETY_BOUNDARIES.map((boundary) => (
              <div key={boundary} className="rounded-2xl border border-white/10 bg-black/15 p-4 text-sm leading-relaxed text-muted-foreground safe-copy">
                {boundary}
              </div>
            ))}
          </div>
        </section>
      </main>
    </article>
  );
}
