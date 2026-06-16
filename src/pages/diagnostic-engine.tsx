import { Link } from "wouter";
import { motion, type Variants } from "framer-motion";
import {
  DIAGNOSTIC_ENGINE_THESIS,
  DIAGNOSTIC_LANES,
  DIAGNOSTIC_PRESCRIPTION_RULES,
  DIAGNOSTIC_STATE_PROFILE,
  DIAGNOSTIC_USAGE,
} from "@/data/diagnostic-engine";
import { HUMAN_LAYERS } from "@/data/human-architecture";
import { ROUTES } from "@/lib/routes";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.72, ease: [0.16, 1, 0.3, 1] as const },
  },
};

function Pill({ children }: { children: string }) {
  return (
    <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-muted-foreground safe-copy">
      {children}
    </span>
  );
}

function SectionLabel({ children }: { children: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/8 px-3 py-1 text-[10px] uppercase tracking-[0.28em] text-primary/70 safe-copy">
      <span className="h-[1px] w-6 bg-primary/45" />
      {children}
    </span>
  );
}

export default function DiagnosticEnginePage() {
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

        <motion.div
          className="container relative z-10 mx-auto max-w-6xl px-4 sm:px-6"
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
        >
          <motion.div variants={fadeUp} className="mb-6 flex flex-wrap gap-3">
            <Link href="/human-architecture" className="rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-xs uppercase tracking-widest text-primary transition hover:bg-primary/15 safe-tap-target">
              ← Human Architecture Kernel
            </Link>
            <Link href="/command-temple" className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs uppercase tracking-widest text-muted-foreground transition hover:text-foreground safe-tap-target">
              Practice Builder
            </Link>
            <Link href="/kundalini-process" className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs uppercase tracking-widest text-muted-foreground transition hover:text-foreground safe-tap-target">
              Kundalini Model
            </Link>
            <Link href="/sahaja-stabilization" className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs uppercase tracking-widest text-muted-foreground transition hover:text-foreground safe-tap-target">
              Sahaja
            </Link>
            <Link href={ROUTES.commandTemple} className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs uppercase tracking-widest text-muted-foreground transition hover:text-foreground safe-tap-target">
              Command Temple
            </Link>
          </motion.div>

          <motion.div variants={fadeUp} className="max-w-4xl">
            <SectionLabel>Diagnostic Engine v1</SectionLabel>
            <h1 className="mt-5 font-serif text-4xl leading-tight text-foreground sm:text-5xl lg:text-6xl safe-title">
              {DIAGNOSTIC_ENGINE_THESIS.title}
            </h1>
            <p className="mt-4 max-w-3xl text-lg text-primary/75 safe-copy">{DIAGNOSTIC_ENGINE_THESIS.subtitle}</p>
            <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg safe-copy">
              {DIAGNOSTIC_ENGINE_THESIS.body}
            </p>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-10 grid gap-4 lg:grid-cols-[1.2fr_.8fr]">
            <div className="rounded-[1.75rem] border border-primary/10 bg-primary/[0.04] p-5 sm:p-6 safe-card">
              <h2 className="font-serif text-2xl text-foreground safe-title">Operational principle</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground safe-copy">{DIAGNOSTIC_ENGINE_THESIS.principle}</p>
            </div>
            <div className="rounded-[1.75rem] border border-white/[0.08] bg-card/35 p-5 sm:p-6 safe-card">
              <h2 className="font-serif text-2xl text-foreground safe-title">Diagnostic flow</h2>
              <ol className="mt-4 space-y-2 text-sm text-muted-foreground safe-copy">
                {DIAGNOSTIC_ENGINE_THESIS.flow.map((step, index) => (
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
        <section className="grid gap-5 lg:grid-cols-2 min-w-0">
          {DIAGNOSTIC_LANES.map((lane, index) => (
            <motion.article
              key={lane.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.72, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-[1.75rem] border border-white/[0.08] bg-card/35 p-5 sm:p-6 shadow-2xl shadow-black/10 safe-card"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-primary/25 bg-primary/10 font-serif text-sm text-primary">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h2 className="font-serif text-2xl text-foreground safe-title">{lane.title}</h2>
                  <p className="text-sm text-primary/70 safe-copy">{lane.layer}</p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-muted-foreground safe-copy">{lane.whyItMatters}</p>

              <div className="mt-5 rounded-2xl border border-white/8 bg-background/35 p-4">
                <div className="text-[10px] uppercase tracking-[0.24em] text-muted-foreground">Diagnostic questions</div>
                <ul className="mt-3 space-y-2 text-sm text-foreground/88 safe-copy">
                  {lane.diagnosticQuestions.map((question) => (
                    <li key={question} className="flex gap-2">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary/70 shrink-0" />
                      <span>{question}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 rounded-2xl border border-primary/10 bg-primary/[0.03] p-4">
                <div className="text-[10px] uppercase tracking-[0.24em] text-primary/60">Corrective bias</div>
                <div className="mt-3 grid gap-3">
                  {Object.entries(lane.correctiveBias).map(([key, value]) => (
                    <div key={key} className="rounded-xl border border-white/8 bg-background/30 p-3">
                      <div className="text-xs uppercase tracking-[0.2em] text-primary/65">{key}</div>
                      <div className="mt-1 text-sm text-muted-foreground safe-copy">{value}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {lane.linkedPractice.map((item) => (
                  <Pill key={item}>{item}</Pill>
                ))}
              </div>
            </motion.article>
          ))}
        </section>

        <section className="mt-16 grid gap-6 lg:grid-cols-[1.05fr_.95fr] min-w-0">
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-[1.75rem] border border-white/[0.08] bg-card/35 p-5 sm:p-7 safe-card"
          >
            <SectionLabel>Prescription Engine</SectionLabel>
            <h2 className="mt-4 font-serif text-3xl text-foreground safe-title">Diagnosis becomes action.</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground safe-copy">
              Each condition below is a practical matching rule: it prevents advanced methods from being used as fantasy, and it prevents basic methods from being dismissed as too simple.
            </p>
            <div className="mt-6 space-y-4">
              {DIAGNOSTIC_PRESCRIPTION_RULES.map((rule) => (
                <div key={rule.condition} className="rounded-2xl border border-white/8 bg-background/35 p-4">
                  <div className="text-sm font-semibold text-foreground safe-copy">{rule.condition}</div>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground safe-copy">{rule.prescription}</p>
                </div>
              ))}
            </div>
          </motion.article>

          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-[1.75rem] border border-white/[0.08] bg-card/35 p-5 sm:p-7 safe-card"
          >
            <SectionLabel>Stage Assessment Matrix</SectionLabel>
            <h2 className="mt-4 font-serif text-3xl text-foreground safe-title">Where is the seeker actually operating?</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground safe-copy">
              A practitioner can be advanced in one layer and immature in another. This matrix protects the system from premature elevation and wrong prescriptions.
            </p>
            <div className="mt-6 space-y-3">
              {DIAGNOSTIC_STATE_PROFILE.map((item, index) => (
                <div key={item.stage} className="rounded-2xl border border-white/8 bg-background/35 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-serif text-xl text-foreground safe-title">{item.stage}</h3>
                    <span className="text-xs uppercase tracking-[0.2em] text-primary/65">{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground safe-copy">{item.reads}</p>
                  <p className="mt-2 text-sm text-primary/80 safe-copy">{item.bestNextMove}</p>
                </div>
              ))}
            </div>
          </motion.article>
        </section>

        <section className="mt-16">
          <div className="mb-8 max-w-3xl">
            <SectionLabel>How to use the engine</SectionLabel>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl text-foreground safe-title">Read the obstruction, not the aspiration.</h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-muted-foreground safe-copy">
              The strongest practice is the one the current instrument can metabolize. Sadhana OS therefore keeps the map honest: body first when the body is unstable, prana first when prana is turbulent, witness first when ego is over-identifying, and integration first when realization is floating above life.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4 min-w-0">
            {DIAGNOSTIC_USAGE.map((item) => (
              <div key={item} className="rounded-[1.5rem] border border-white/[0.08] bg-card/35 p-5 safe-card">
                <p className="text-sm leading-relaxed text-muted-foreground safe-copy">{item}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16 rounded-[1.75rem] border border-primary/10 bg-primary/[0.04] p-5 sm:p-7 safe-card">
          <div className="flex flex-wrap items-center gap-3">
            <SectionLabel>Kernel linkage</SectionLabel>
            <span className="text-xs uppercase tracking-[0.22em] text-muted-foreground">Connected with the human architecture layer map</span>
          </div>
          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            {HUMAN_LAYERS.slice(0, 3).map((layer) => (
              <div key={layer.name} className="rounded-2xl border border-white/8 bg-background/35 p-4">
                <div className="text-[10px] uppercase tracking-[0.24em] text-primary/60">{layer.correspondence}</div>
                <h3 className="mt-2 font-serif text-xl text-foreground safe-title">{layer.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground safe-copy">{layer.illusion}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </article>
  );
}
