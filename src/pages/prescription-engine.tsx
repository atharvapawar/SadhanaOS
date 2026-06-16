
import { Link } from "wouter";
import { motion, type Variants } from "framer-motion";
import { SafetyScopeNotice } from "@/components/safety-scope-notice";
import {
  PRESCRIPTION_DOSING,
  PRESCRIPTION_ENGINE_THESIS,
  PRESCRIPTION_GATES,
  PRESCRIPTION_OUTPUT_TEMPLATE,
  PRESCRIPTION_PATHS,
  PRESCRIPTION_RULE_MATRIX,
} from "@/data/prescription-engine";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20, filter: "blur(4px)" },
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

function Chip({ children }: { children: string }) {
  return <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-muted-foreground safe-copy">{children}</span>;
}

export default function PrescriptionEnginePage() {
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
            <Link href="/diagnostic-engine" className="rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-xs uppercase tracking-widest text-primary transition hover:bg-primary/15 safe-tap-target">
              ← Diagnostic Engine
            </Link>
            <Link href="/human-architecture" className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs uppercase tracking-widest text-muted-foreground transition hover:text-foreground safe-tap-target">
              Human Architecture
            </Link>
            <Link href="/command-temple" className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs uppercase tracking-widest text-muted-foreground transition hover:text-foreground safe-tap-target">
              Practice Builder
            </Link>
          </motion.div>

          <motion.div variants={fadeUp} className="max-w-4xl">
            {SectionLabel({ children: "Engine v1" })}
            <h1 className="mt-5 font-serif text-4xl leading-tight text-foreground sm:text-5xl lg:text-6xl safe-title">Sadhana OS Prescription Engine</h1>
            <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg safe-copy">{PRESCRIPTION_ENGINE_THESIS.body}</p>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              { label: "Primary rule", value: PRESCRIPTION_ENGINE_THESIS.principle },
              { label: "Core promise", value: "Use the minimum effective dose that actually shifts the obstruction." },
              { label: "Success test", value: "The practitioner becomes clearer, steadier, kinder, and more capable in ordinary life." },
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
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.72 }}
            className="rounded-[1.75rem] border border-primary/10 bg-primary/[0.04] p-5 sm:p-7 safe-card"
          >
            {SectionLabel({ children: "Prescriptive Workflow" })}
            <h2 className="mt-4 font-serif text-3xl text-foreground safe-title">From diagnosis to the next correct practice</h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground safe-copy">The engine never asks what is most impressive. It asks what will actually move the practitioner forward without distorting the instrument.</p>
            <div className="mt-6 space-y-3">
              {PRESCRIPTION_ENGINE_THESIS.flow.map((item, index) => (
                <div key={item} className="rounded-2xl border border-white/8 bg-background/35 p-4 text-sm text-foreground/90 safe-copy">
                  <span className="mr-3 text-primary/60">{index + 1}.</span>{item}
                </div>
              ))}
            </div>
          </motion.article>

          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.72, delay: 0.08 }}
            className="rounded-[1.75rem] border border-white/8 bg-card/30 p-5 sm:p-7 safe-card"
          >
            {SectionLabel({ children: "Prescription Gates" })}
            <h2 className="mt-4 font-serif text-3xl text-foreground safe-title">What must be true before the dose is raised</h2>
            <div className="mt-6 space-y-4">
              {PRESCRIPTION_GATES.map((gate) => (
                <div key={gate.name} className="rounded-2xl border border-white/8 bg-background/30 p-4">
                  <div className="font-serif text-xl text-primary safe-title">{gate.name}</div>
                  <p className="mt-2 text-sm text-muted-foreground safe-copy">{gate.rule}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {gate.examples.map((example) => <Chip key={example}>{example}</Chip>)}
                  </div>
                </div>
              ))}
            </div>
          </motion.article>
        </section>

        <section className="mt-16">
          {SectionLabel({ children: "Rule Matrix" })}
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl text-foreground safe-title">State-to-practice mapping</h2>
          <p className="mt-4 max-w-3xl text-sm sm:text-base leading-relaxed text-muted-foreground safe-copy">Each row names a dominant obstruction, the goal of the prescription, what to do, what to avoid, and when to review. The point is not variety. The point is right dosage.</p>

          <div className="mt-8 grid gap-5 lg:grid-cols-2 min-w-0">
            {PRESCRIPTION_RULE_MATRIX.map((item) => (
              <motion.article
                key={item.condition}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.68 }}
                className="rounded-[1.75rem] border border-white/[0.08] bg-card/35 p-5 sm:p-6 safe-card"
              >
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="font-serif text-2xl text-foreground safe-title">{item.condition}</h3>
                  <Chip>{item.primaryGoal}</Chip>
                </div>
                <p className="mt-4 text-sm text-muted-foreground safe-copy">Diagnosis: {item.diagnosis.join(" · ")}</p>
                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  <div className="rounded-2xl border border-white/8 bg-background/30 p-4">
                    <div className="text-[10px] uppercase tracking-[0.24em] text-muted-foreground">Prescription</div>
                    <p className="mt-2 text-sm leading-relaxed text-foreground/90 safe-copy">{item.prescription.join(" · ")}</p>
                    <div className="mt-4 text-[10px] uppercase tracking-[0.24em] text-muted-foreground">Amplifiers</div>
                    <p className="mt-2 text-sm leading-relaxed text-primary/80 safe-copy">{item.amplifiers.join(" · ")}</p>
                  </div>
                  <div className="rounded-2xl border border-white/8 bg-background/30 p-4">
                    <div className="text-[10px] uppercase tracking-[0.24em] text-muted-foreground">Avoid</div>
                    <p className="mt-2 text-sm leading-relaxed text-amber-100/85 safe-copy">{item.avoid.join(" · ")}</p>
                    <div className="mt-4 text-[10px] uppercase tracking-[0.24em] text-muted-foreground">Review</div>
                    <p className="mt-2 text-sm leading-relaxed text-foreground/90 safe-copy">{item.review}</p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="mt-16 grid gap-6 lg:grid-cols-2 min-w-0">
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.72 }}
            className="rounded-[1.75rem] border border-white/8 bg-background/35 p-5 sm:p-7 safe-card"
          >
            {SectionLabel({ children: "Dosage" })}
            <h2 className="mt-4 font-serif text-3xl text-foreground safe-title">How much practice belongs in the system</h2>
            <div className="mt-6 space-y-4">
              {PRESCRIPTION_DOSING.map((item) => (
                <div key={item.stage} className="rounded-2xl border border-white/8 bg-background/30 p-4">
                  <div className="font-medium text-primary safe-copy">{item.stage}</div>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground safe-copy">{item.guidance}</p>
                </div>
              ))}
            </div>
          </motion.article>

          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.72, delay: 0.1 }}
            className="rounded-[1.75rem] border border-primary/10 bg-primary/[0.04] p-5 sm:p-7 safe-card"
          >
            {SectionLabel({ children: "Output Template" })}
            <h2 className="mt-4 font-serif text-3xl text-foreground safe-title">What the engine should emit</h2>
            <div className="mt-6 space-y-3">
              {PRESCRIPTION_OUTPUT_TEMPLATE.map((line) => (
                <div key={line} className="rounded-2xl border border-white/8 bg-background/35 p-4 text-sm leading-relaxed text-foreground/90 safe-copy">
                  {line}
                </div>
              ))}
            </div>
          </motion.article>
        </section>

        <section className="mt-16">
          {SectionLabel({ children: "Pathways" })}
          <h2 className="mt-4 font-serif text-3xl text-foreground safe-title">How the engine follows the ladder instead of randomizing practice</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {PRESCRIPTION_PATHS.map((path) => (
              <div key={path.title} className="rounded-[1.5rem] border border-white/8 bg-card/30 p-5 safe-card">
                <h3 className="font-serif text-xl text-primary safe-title">{path.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground safe-copy">{path.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {path.sequence.map((step) => <Chip key={step}>{step}</Chip>)}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16 rounded-[1.75rem] border border-white/8 bg-background/30 p-5 sm:p-7 safe-card">
          {SectionLabel({ children: "Command Links" })}
          <h2 className="mt-4 font-serif text-3xl text-foreground safe-title">The engine sits between diagnosis and daily practice</h2>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground safe-copy">Use the kernel to understand the human model, the diagnostic engine to read the obstruction, and the prescription engine to decide the next correct practice. Then move into the practice builder with the dose already clarified.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/human-architecture" className="rounded-full border border-primary/30 bg-primary/10 px-5 py-3 text-xs uppercase tracking-[0.18em] text-primary transition hover:bg-primary/15 safe-tap-target">
              Open the kernel
            </Link>
            <Link href="/diagnostic-engine" className="rounded-full border border-white/10 bg-white/[0.03] px-5 py-3 text-xs uppercase tracking-[0.18em] text-muted-foreground transition hover:text-foreground safe-tap-target">
              Review diagnostics
            </Link>
            <Link href="/command-temple" className="rounded-full border border-white/10 bg-white/[0.03] px-5 py-3 text-xs uppercase tracking-[0.18em] text-muted-foreground transition hover:text-foreground safe-tap-target">
              Enter practice builder
            </Link>
            <Link href="/kundalini-process" className="rounded-full border border-white/10 bg-white/[0.03] px-5 py-3 text-xs uppercase tracking-[0.18em] text-muted-foreground transition hover:text-foreground safe-tap-target">
              Study kundalini model
            </Link>
            <Link href="/sahaja-stabilization" className="rounded-full border border-white/10 bg-white/[0.03] px-5 py-3 text-xs uppercase tracking-[0.18em] text-muted-foreground transition hover:text-foreground safe-tap-target">
              Study sahaja
            </Link>
          </div>
        </section>
      </main>
    </article>
  );
}
