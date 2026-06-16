import { Link } from "wouter";
import { motion, type Variants } from "framer-motion";
import { SafetyScopeNotice } from "@/components/safety-scope-notice";
import {
  EGO_MAP,
  GUNA_ENGINE,
  GRANTHI_MAP,
  HUMAN_KERNEL_THESIS,
  HUMAN_LAYERS,
  KOSHA_DIAGNOSTICS,
  MISALIGNMENTS,
  PRACTICE_MATRIX,
  STAGE_ASCENT,
} from "@/data/human-architecture";
import { EVOLUTION_CYCLES } from "@/data/evolution-engine";
import { ROUTES } from "@/lib/routes";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 22, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] as const },
  },
};

function sectionLabel(text: string) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/8 px-3 py-1 text-[10px] uppercase tracking-[0.28em] text-primary/70 safe-copy">
      <span className="h-[1px] w-6 bg-primary/45" />
      {text}
    </span>
  );
}

function Chip({ children }: { children: string }) {
  return <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-muted-foreground safe-copy">{children}</span>;
}

export default function HumanArchitecture() {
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
            <Link href={ROUTES.commandTemple} className="rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-xs uppercase tracking-widest text-primary transition hover:bg-primary/15 safe-tap-target">
              ← Command Temple
            </Link>
            <Link href="/inner-science" className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs uppercase tracking-widest text-muted-foreground transition hover:text-foreground safe-tap-target">
              Inner Science
            </Link>
            <Link href="/command-temple" className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs uppercase tracking-widest text-muted-foreground transition hover:text-foreground safe-tap-target">
              Practice Builder
            </Link>
            <Link href="/diagnostic-engine" className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs uppercase tracking-widest text-muted-foreground transition hover:text-foreground safe-tap-target">
              Diagnostic Engine
            </Link>
            <Link href="/prescription-engine" className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs uppercase tracking-widest text-muted-foreground transition hover:text-foreground safe-tap-target">
              Prescription Engine
            </Link>
            <Link href="/kundalini-process" className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs uppercase tracking-widest text-muted-foreground transition hover:text-foreground safe-tap-target">
              Kundalini Model
            </Link>
            <Link href="/sahaja-stabilization" className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs uppercase tracking-widest text-muted-foreground transition hover:text-foreground safe-tap-target">
              Sahaja
            </Link>
          </motion.div>

          <motion.div variants={fadeUp} className="max-w-4xl">
            {sectionLabel("Kernel v1")}
            <h1 className="mt-5 font-serif text-4xl leading-tight text-foreground sm:text-5xl lg:text-6xl safe-title">Sadhana OS Human Architecture</h1>
            <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg safe-copy">{HUMAN_KERNEL_THESIS.body}</p>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground/90 safe-copy">The kernel now feeds the Diagnostic Engine, which feeds the Prescription Engine, so the system can read state before selecting practice.</p>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              { label: "Primary question", value: "What layer is being transformed right now?" },
              { label: "Primary failure", value: "Using a higher technology before the lower vessel is stable." },
              { label: "Primary criterion", value: "Does the practice leave the seeker clearer, steadier, kinder, and more capable?" },
            ].map((item) => (
              <div key={item.label} className="rounded-3xl border border-primary/10 bg-card/35 p-5 shadow-xl shadow-black/10 safe-card">
                <div className="text-[10px] uppercase tracking-[0.24em] text-primary/60 safe-copy">{item.label}</div>
                <p className="mt-3 text-sm leading-relaxed text-foreground/90 safe-copy">{item.value}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      <main className="container mx-auto max-w-6xl px-4 sm:px-6 pt-14 sm:pt-18">
        <SafetyScopeNotice />

        <section className="mt-12 grid gap-5 lg:grid-cols-2 min-w-0">
          {HUMAN_LAYERS.map((layer, index) => (
            <motion.article
              key={layer.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.72, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-[1.75rem] border border-white/[0.08] bg-card/35 p-5 sm:p-6 shadow-2xl shadow-black/10 safe-card"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-primary/25 bg-primary/10 font-serif text-sm text-primary">{layer.num}</span>
                <div>
                  <h2 className="font-serif text-2xl text-foreground safe-title">{layer.name}</h2>
                  <p className="text-sm text-primary/70 safe-copy">{layer.correspondence}</p>
                </div>
              </div>

              <div className="mt-5 grid gap-4 md:grid-cols-[1.1fr_.9fr]">
                <div className="rounded-2xl border border-white/8 bg-background/35 p-4">
                  <div className="text-[10px] uppercase tracking-[0.24em] text-muted-foreground">Core illusion</div>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/90 safe-copy">{layer.illusion}</p>
                  <div className="mt-4 text-[10px] uppercase tracking-[0.24em] text-muted-foreground">Primary function</div>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground safe-copy">{layer.coreFunction}</p>
                </div>
                <div className="rounded-2xl border border-white/8 bg-background/35 p-4">
                  <div className="text-[10px] uppercase tracking-[0.24em] text-muted-foreground">Load-bearing practices</div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {layer.loadBearing.map((item) => (
                      <Chip key={item}>{item}</Chip>
                    ))}
                  </div>
                  <div className="mt-4 text-[10px] uppercase tracking-[0.24em] text-muted-foreground">Success marker</div>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/85 safe-copy">{layer.maturation}</p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-3 text-xs">
                <Chip>{layer.element}</Chip>
                <span className="rounded-full border border-red-400/15 bg-red-500/5 px-3 py-1 text-red-100/80 safe-copy">Avoid: {layer.failureMode}</span>
              </div>
            </motion.article>
          ))}
        </section>

        <section className="mt-16 grid gap-6 lg:grid-cols-2 min-w-0">
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-[1.75rem] border border-primary/10 bg-primary/[0.04] p-5 sm:p-7 safe-card"
          >
            {sectionLabel("Diagnostic Engine")}
            <h2 className="mt-4 font-serif text-3xl text-foreground safe-title">Guna, Kosha, Ego, Granthi</h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground safe-copy">Diagnosis is the difference between a living system and a checklist. The right practice depends on what is dominant, what is blocked, and what illusion is currently being defended.</p>

            <div className="mt-6 space-y-4">
              <div className="rounded-2xl border border-white/8 bg-background/35 p-4">
                <h3 className="font-serif text-xl text-primary safe-title">Guna engine</h3>
                <div className="mt-4 grid gap-3 md:grid-cols-2">
                  {GUNA_ENGINE.map((item) => (
                    <div key={item.name} className="rounded-2xl border border-white/8 bg-background/30 p-4">
                      <div className="text-sm font-semibold text-foreground">{item.name}</div>
                      <p className="mt-2 text-xs uppercase tracking-[0.2em] text-muted-foreground safe-copy">Signs</p>
                      <p className="mt-1 text-sm text-muted-foreground safe-copy">{item.signs.join(" · ")}</p>
                      <p className="mt-3 text-xs uppercase tracking-[0.2em] text-muted-foreground safe-copy">Corrective bias</p>
                      <p className="mt-1 text-sm text-foreground/90 safe-copy">{item.unlocks.join(" · ")}</p>
                      <p className="mt-3 text-sm text-amber-100/85 safe-copy">{item.distortion}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl border border-white/8 bg-background/35 p-4">
                  <h3 className="font-serif text-xl text-primary safe-title">Kosha markers</h3>
                  <div className="mt-4 space-y-3">
                    {KOSHA_DIAGNOSTICS.map((item) => (
                      <div key={item.name} className="rounded-2xl border border-white/8 bg-background/30 p-4 text-sm">
                        <div className="font-medium text-foreground">{item.name}</div>
                        <p className="mt-1 text-xs uppercase tracking-[0.2em] text-muted-foreground safe-copy">Maturity</p>
                        <p className="mt-1 text-muted-foreground safe-copy">{item.maturity}</p>
                        <p className="mt-2 text-xs uppercase tracking-[0.2em] text-muted-foreground safe-copy">Blockage</p>
                        <p className="mt-1 text-amber-100/85 safe-copy">{item.blockage}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="rounded-2xl border border-white/8 bg-background/35 p-4">
                  <h3 className="font-serif text-xl text-primary safe-title">Granthi + ego diagnostics</h3>
                  <div className="mt-4 space-y-3">
                    {GRANTHI_MAP.map((item) => (
                      <div key={item.name} className="rounded-2xl border border-white/8 bg-background/30 p-4 text-sm">
                        <div className="font-medium text-foreground">{item.name}</div>
                        <p className="mt-1 text-muted-foreground safe-copy">{item.theme}</p>
                        <p className="mt-2 text-xs uppercase tracking-[0.2em] text-muted-foreground safe-copy">Untying keys</p>
                        <p className="mt-1 text-foreground/90 safe-copy">{item.untyingKeys.join(" · ")}</p>
                      </div>
                    ))}
                    {EGO_MAP.map((item) => (
                      <div key={item.type} className="rounded-2xl border border-white/8 bg-background/30 p-4 text-sm">
                        <div className="font-medium text-foreground">{item.type}</div>
                        <p className="mt-1 text-muted-foreground safe-copy">{item.pattern}</p>
                        <p className="mt-2 text-xs uppercase tracking-[0.2em] text-muted-foreground safe-copy">Antidote</p>
                        <p className="mt-1 text-foreground/90 safe-copy">{item.antidote}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.article>

          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="rounded-[1.75rem] border border-white/8 bg-card/30 p-5 sm:p-7 safe-card"
          >
            {sectionLabel("Practice Taxonomy")}
            <h2 className="mt-4 font-serif text-3xl text-foreground safe-title">What each practice is actually doing</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground safe-copy">This is where the architecture becomes actionable. Each technique must be understood by its load-bearing role, not by its popularity.</p>
            <div className="mt-6 grid gap-3">
              {PRACTICE_MATRIX.map((item) => (
                <div key={item.name} className="rounded-2xl border border-white/8 bg-background/30 p-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-serif text-xl text-primary safe-title">{item.name}</h3>
                    <Chip>{item.class}</Chip>
                    <Chip>{item.layer}</Chip>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground safe-copy">{item.role}</p>
                </div>
              ))}
            </div>
          </motion.article>
        </section>

        <section className="mt-16 rounded-[1.75rem] border border-white/8 bg-card/30 p-5 sm:p-7 safe-card">
          {sectionLabel("Ascent Ladder")}
          <h2 className="mt-4 font-serif text-3xl text-foreground safe-title">Body → Prana → Mind → Witness → Absorption → Liberation → Integration → Sahaja</h2>
          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            {STAGE_ASCENT.map((stage, i) => (
              <div key={stage.title} className="rounded-2xl border border-white/8 bg-background/30 p-4">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-primary/20 bg-primary/10 text-sm text-primary">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="font-serif text-xl text-foreground safe-title">{stage.title}</h3>
                </div>
                <p className="mt-3 text-xs uppercase tracking-[0.22em] text-muted-foreground safe-copy">Unlocks</p>
                <p className="mt-1 text-sm text-foreground/90 safe-copy">{stage.unlocks.join(" · ")}</p>
                <p className="mt-3 text-xs uppercase tracking-[0.22em] text-muted-foreground safe-copy">Failure mode</p>
                <p className="mt-1 text-sm text-amber-100/85 safe-copy">{stage.danger}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16 rounded-[1.75rem] border border-white/8 bg-background/30 p-5 sm:p-7 safe-card">
          {sectionLabel("Long-Term Evolution")}
          <h2 className="mt-4 font-serif text-3xl text-foreground safe-title">The path must remain alive through years, seasons, and regression</h2>
          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            {EVOLUTION_CYCLES.map((cycle, index) => (
              <div key={cycle.title} className="rounded-2xl border border-white/8 bg-background/30 p-4">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-primary/20 bg-primary/10 text-sm text-primary">{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="font-serif text-xl text-foreground safe-title">{cycle.title}</h3>
                </div>
                <p className="mt-2 text-sm text-muted-foreground safe-copy">{cycle.question}</p>
                <p className="mt-3 text-xs uppercase tracking-[0.22em] text-muted-foreground safe-copy">Core emphasis</p>
                <p className="mt-1 text-sm text-foreground/90 safe-copy">{cycle.focus.join(" · ")}</p>
                <p className="mt-3 text-sm leading-relaxed text-amber-100/85 safe-copy">{cycle.danger}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16 grid gap-5 lg:grid-cols-2 min-w-0">
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-[1.75rem] border border-primary/10 bg-primary/[0.04] p-5 sm:p-7 safe-card"
          >
            {sectionLabel("Meta-Process")}
            <h2 className="mt-4 font-serif text-3xl text-foreground safe-title">Kundalini is a process, not a stunt</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground safe-copy">The architecture treats kundalini as a whole-system unfolding that can arise through devotion, pranayama, kriya, inquiry, tantra, grace, or a combination of these. It is not a self-invited performance project.</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {[
                ["Supports", "purification, energetic integration, attention refinement, and deeper surrender"],
                ["Requires", "stability, ethics, guidance, and strong integration capacity"],
                ["Fails when", "forced breath, egoic ambition, or sensory chasing dominate"],
                ["Best understood as", "an unfolding of the whole vessel, not a single technique"],
              ].map(([label, value]) => (
                <div key={label} className="rounded-2xl border border-white/8 bg-background/30 p-4">
                  <div className="text-xs uppercase tracking-[0.22em] text-muted-foreground safe-copy">{label}</div>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/90 safe-copy">{value}</p>
                </div>
              ))}
            </div>
          </motion.article>

          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="rounded-[1.75rem] border border-white/8 bg-card/30 p-5 sm:p-7 safe-card"
          >
            {sectionLabel("Correction Layer")}
            <h2 className="mt-4 font-serif text-3xl text-foreground safe-title">Where the system is most often misaligned</h2>
            <div className="mt-6 space-y-3">
              {MISALIGNMENTS.map((item) => (
                <div key={item.title} className="rounded-2xl border border-white/8 bg-background/30 p-4">
                  <h3 className="font-serif text-xl text-primary safe-title">{item.title}</h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {item.items.map((value) => (
                      <Chip key={value}>{value}</Chip>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.article>
        </section>

        <section className="mt-16 rounded-[1.75rem] border border-white/8 bg-card/30 p-5 sm:p-7 safe-card">
          {sectionLabel("Operating Rule")}
          <h2 className="mt-4 font-serif text-3xl text-foreground safe-title">Every practice must answer four questions</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {[
              ["What layer does it transform?", "Without this, the practice is floating."],
              ["What illusion does it weaken?", "Without this, the practice may be cosmetic."],
              ["What obstacle does it remove?", "Without this, prescription is vague."],
              ["What is the success marker?", "Without this, progress cannot be verified."],
            ].map(([q, a]) => (
              <div key={q} className="rounded-2xl border border-white/8 bg-background/30 p-4">
                <p className="text-sm font-medium text-foreground safe-copy">{q}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground safe-copy">{a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16 flex flex-col items-start gap-4 rounded-[1.75rem] border border-primary/10 bg-primary/[0.04] p-5 sm:p-7 md:flex-row md:items-center md:justify-between safe-card">
          <div>
            <div className="text-xs uppercase tracking-[0.24em] text-primary/70 safe-copy">Next chamber</div>
            <h2 className="mt-2 font-serif text-3xl text-foreground safe-title">Use the kernel to diagnose, then prescribe</h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground safe-copy">The next implementation layer should bind readiness, practice choice, and failure-mode correction into one living diagnostic flow. That is where this stops being a library and becomes an operating system.</p>
          </div>
          <Link href={ROUTES.commandTemple} className="inline-flex rounded-full border border-primary/30 bg-primary/10 px-5 py-3 text-xs uppercase tracking-[0.18em] text-primary transition hover:bg-primary/15 safe-tap-target">
            Back to Command Temple
          </Link>
        </section>
      </main>
    </article>
  );
}
