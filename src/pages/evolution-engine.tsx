import { Link } from "wouter";
import { motion, type Variants } from "framer-motion";
import { SafetyScopeNotice } from "@/components/safety-scope-notice";
import {
  EVOLUTION_CYCLES,
  EVOLUTION_DASHBOARD,
  EVOLUTION_ENGINE_THESIS,
  EVOLUTION_PLATEAUS,
  EVOLUTION_REGRESSION,
  EVOLUTION_RULES,
  EVOLUTION_SEASONS,
} from "@/data/evolution-engine";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.72, ease: [0.16, 1, 0.3, 1] as const },
  },
};

function SectionLabel({ children }: { children: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/8 px-3 py-1 text-[10px] uppercase tracking-[0.28em] text-primary/70 safe-copy">
      <span className="h-[1px] w-6 bg-primary/45" />
      {children}
    </span>
  );
}

function Pill({ children }: { children: string }) {
  return <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-muted-foreground safe-copy">{children}</span>;
}

export default function EvolutionEnginePage() {
  return (
    <article className="min-h-screen overflow-x-hidden pb-24 sm:pb-32">
      <section className="relative overflow-hidden border-b border-white/[0.05] pt-20 sm:pt-28 pb-16 sm:pb-20">
        <div className="pointer-events-none absolute inset-0">
          <div
            className="absolute left-1/2 top-0 h-[420px] w-[760px] -translate-x-1/2 rounded-full opacity-[0.10]"
            style={{ background: "radial-gradient(ellipse at center, #cca84e 0%, transparent 68%)", filter: "blur(84px)" }}
          />
          <div className="absolute inset-0 sacred-grid opacity-[0.12]" />
        </div>

        <motion.div className="container relative z-10 mx-auto max-w-6xl px-4 sm:px-6" initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.08 } } }}>
          <motion.div variants={fadeUp} className="mb-6 flex flex-wrap gap-3">
            <Link href="/sahaja-stabilization" className="rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-xs uppercase tracking-widest text-primary transition hover:bg-primary/15 safe-tap-target">
              ← Sahaja Stabilization
            </Link>
            <Link href="/human-architecture" className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs uppercase tracking-widest text-muted-foreground transition hover:text-foreground safe-tap-target">
              Kernel
            </Link>
            <Link href="/diagnostic-engine" className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs uppercase tracking-widest text-muted-foreground transition hover:text-foreground safe-tap-target">
              Diagnostics
            </Link>
            <Link href="/knowledge-wings" className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs uppercase tracking-widest text-muted-foreground transition hover:text-foreground safe-tap-target">
              Knowledge Wings
            </Link>
          </motion.div>

          <motion.div variants={fadeUp} className="max-w-4xl">
            <SectionLabel>Evolution v1</SectionLabel>
            <h1 className="mt-5 font-serif text-4xl leading-tight text-foreground sm:text-5xl lg:text-6xl safe-title">
              {EVOLUTION_ENGINE_THESIS.title}
            </h1>
            <p className="mt-4 max-w-3xl text-lg text-primary/75 safe-copy">{EVOLUTION_ENGINE_THESIS.subtitle}</p>
            <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg safe-copy">
              {EVOLUTION_ENGINE_THESIS.body}
            </p>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-10 grid gap-4 lg:grid-cols-[1.15fr_.85fr]">
            <div className="rounded-[1.75rem] border border-primary/10 bg-primary/[0.04] p-5 sm:p-6 safe-card">
              <h2 className="font-serif text-2xl text-foreground safe-title">Operational principle</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground safe-copy">{EVOLUTION_ENGINE_THESIS.principle}</p>
            </div>
            <div className="rounded-[1.75rem] border border-white/[0.08] bg-card/35 p-5 sm:p-6 safe-card">
              <h2 className="font-serif text-2xl text-foreground safe-title">Evolution flow</h2>
              <ol className="mt-4 space-y-2 text-sm text-muted-foreground safe-copy">
                {EVOLUTION_ENGINE_THESIS.flow.map((step, index) => (
                  <li key={step} className="flex gap-3">
                    <span className="text-primary/80">{index + 1}.</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </motion.div>
        </motion.div>
      </section>

      <main className="container mx-auto max-w-6xl px-4 sm:px-6 pt-14 sm:pt-18">
        <SafetyScopeNotice />

        <section className="mt-12 grid gap-5 lg:grid-cols-2 min-w-0">
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.72 }}
            className="rounded-[1.75rem] border border-primary/10 bg-primary/[0.04] p-5 sm:p-7 safe-card"
          >
            <SectionLabel>Evolution cycles</SectionLabel>
            <h2 className="mt-4 font-serif text-3xl text-foreground safe-title">The path repeats in higher and subtler forms</h2>
            <div className="mt-6 space-y-4">
              {EVOLUTION_CYCLES.map((cycle, index) => (
                <div key={cycle.title} className="rounded-2xl border border-white/8 bg-background/35 p-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-primary/20 bg-primary/10 font-serif text-sm text-primary">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <div className="font-serif text-xl text-foreground safe-title">{cycle.title}</div>
                      <p className="text-sm text-muted-foreground safe-copy">{cycle.question}</p>
                    </div>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {cycle.focus.map((item) => (
                      <Pill key={item}>{item}</Pill>
                    ))}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-amber-100/85 safe-copy">{cycle.danger}</p>
                </div>
              ))}
            </div>
          </motion.article>

          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.72, delay: 0.08 }}
            className="rounded-[1.75rem] border border-white/[0.08] bg-card/35 p-5 sm:p-7 safe-card"
          >
            <SectionLabel>Plateaus and regressions</SectionLabel>
            <h2 className="mt-4 font-serif text-3xl text-foreground safe-title">When progress slows, the engine reads the terrain instead of panicking</h2>
            <div className="mt-6 space-y-4">
              {EVOLUTION_PLATEAUS.map((item) => (
                <div key={item.title} className="rounded-2xl border border-white/8 bg-background/35 p-4">
                  <div className="font-serif text-xl text-primary safe-title">{item.title}</div>
                  <p className="mt-2 text-xs uppercase tracking-[0.22em] text-muted-foreground safe-copy">Symptoms</p>
                  <p className="mt-1 text-sm leading-relaxed text-foreground/90 safe-copy">{item.symptoms.join(" · ")}</p>
                  <p className="mt-3 text-xs uppercase tracking-[0.22em] text-muted-foreground safe-copy">Response</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground safe-copy">{item.response.join(" · ")}</p>
                </div>
              ))}
              <div className="rounded-2xl border border-white/8 bg-background/35 p-4">
                <div className="font-serif text-xl text-primary safe-title">Regression triggers</div>
                <div className="mt-4 space-y-3">
                  {EVOLUTION_REGRESSION.map((item) => (
                    <div key={item.trigger} className="rounded-2xl border border-white/8 bg-background/30 p-4">
                      <p className="text-sm font-medium text-foreground safe-copy">{item.trigger}</p>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground safe-copy">{item.response}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.article>
        </section>

        <section className="mt-16 grid gap-6 lg:grid-cols-[1.1fr_.9fr] min-w-0">
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.72 }}
            className="rounded-[1.75rem] border border-primary/10 bg-primary/[0.04] p-5 sm:p-7 safe-card"
          >
            <SectionLabel>Season and age intelligence</SectionLabel>
            <h2 className="mt-4 font-serif text-3xl text-foreground safe-title">The same soul does not need the same dosage at every life stage</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {EVOLUTION_SEASONS.map((season) => (
                <div key={season.season} className="rounded-2xl border border-white/8 bg-background/35 p-4">
                  <div className="font-serif text-xl text-foreground safe-title">{season.season}</div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {season.emphasis.map((item) => (
                      <Pill key={item}>{item}</Pill>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-2xl border border-white/8 bg-background/35 p-4 text-sm leading-relaxed text-muted-foreground safe-copy">
              Youth can emphasize discipline and purification; midlife can emphasize integration and responsibility; later life can emphasize contemplation, surrender, simplification, and transmission.
            </div>
          </motion.article>

          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.72, delay: 0.08 }}
            className="rounded-[1.75rem] border border-white/8 bg-card/35 p-5 sm:p-7 safe-card"
          >
            <SectionLabel>Evolution dashboard</SectionLabel>
            <h2 className="mt-4 font-serif text-3xl text-foreground safe-title">Track the long arc without losing the present</h2>
            <div className="mt-6 space-y-3">
              {EVOLUTION_DASHBOARD.metrics.map((item) => (
                <div key={item.name} className="rounded-2xl border border-white/8 bg-background/35 p-4">
                  <div className="font-medium text-primary safe-copy">{item.name}</div>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground safe-copy">{item.read}</p>
                </div>
              ))}
            </div>
            <div className="mt-5 rounded-2xl border border-white/8 bg-background/35 p-4">
              <div className="text-xs uppercase tracking-[0.22em] text-muted-foreground safe-copy">Context variables</div>
              <div className="mt-3 flex flex-wrap gap-2">
                {EVOLUTION_DASHBOARD.context.map((item) => (
                  <Pill key={item}>{item}</Pill>
                ))}
              </div>
            </div>
          </motion.article>
        </section>

        <section className="mt-16 rounded-[1.75rem] border border-white/8 bg-card/30 p-5 sm:p-7 safe-card">
          <SectionLabel>Evolution rules</SectionLabel>
          <h2 className="mt-4 font-serif text-3xl text-foreground safe-title">What keeps the river alive for decades</h2>
          <div className="mt-6 grid gap-3 md:grid-cols-2">
            {EVOLUTION_RULES.map((rule) => (
              <div key={rule} className="rounded-2xl border border-white/8 bg-background/35 p-4 text-sm leading-relaxed text-foreground/90 safe-copy">
                {rule}
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16 rounded-[1.75rem] border border-white/8 bg-background/30 p-5 sm:p-7 safe-card">
          <SectionLabel>Command links</SectionLabel>
          <h2 className="mt-4 font-serif text-3xl text-foreground safe-title">Use the evolution engine after sahaja so the whole system remains alive</h2>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground safe-copy">
            Long-term evolution is the final temporal layer: the path is not complete until it can mature through decades, changing life roles, regressions, restoration, and renewed growth.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/sahaja-stabilization" className="rounded-full border border-primary/30 bg-primary/10 px-5 py-3 text-xs uppercase tracking-[0.18em] text-primary transition hover:bg-primary/15 safe-tap-target">
              Return to sahaja
            </Link>
            <Link href="/kundalini-process" className="rounded-full border border-white/10 bg-white/[0.03] px-5 py-3 text-xs uppercase tracking-[0.18em] text-muted-foreground transition hover:text-foreground safe-tap-target">
              Review kundalini
            </Link>
            <Link href="/knowledge-wings" className="rounded-full border border-white/10 bg-white/[0.03] px-5 py-3 text-xs uppercase tracking-[0.18em] text-muted-foreground transition hover:text-foreground safe-tap-target">
              Study the wings
            </Link>
          </div>
        </section>

        <div className="mt-16">
          <SafetyScopeNotice variant="compact" id="evolution-engine-safety-scope" />
        </div>
      </main>
    </article>
  );
}
