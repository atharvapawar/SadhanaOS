import { Link } from "wouter";
import { motion, type Variants } from "framer-motion";
import { SafetyScopeNotice } from "@/components/safety-scope-notice";
import {
  SAHAJA_GATES,
  SAHAJA_INTEGRATION,
  SAHAJA_NOT_SAME_AS,
  SAHAJA_PHASES,
  SAHAJA_STABILIZATION_THESIS,
  SAHAJA_TRADITIONAL_BRIDGES,
} from "@/data/sahaja-stabilization";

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

function Pill({ children }: { children: string }) {
  return <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-muted-foreground safe-copy">{children}</span>;
}

export default function SahajaStabilizationPage() {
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
            <Link href="/kundalini-process" className="rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-xs uppercase tracking-widest text-primary transition hover:bg-primary/15 safe-tap-target">
              ← Kundalini Process
            </Link>
            <Link href="/human-architecture" className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs uppercase tracking-widest text-muted-foreground transition hover:text-foreground safe-tap-target">
              Human Architecture
            </Link>
            <Link href="/diagnostic-engine" className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs uppercase tracking-widest text-muted-foreground transition hover:text-foreground safe-tap-target">
              Diagnostics
            </Link>
            <Link href="/prescription-engine" className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs uppercase tracking-widest text-muted-foreground transition hover:text-foreground safe-tap-target">
              Prescription
            </Link>
          </motion.div>

          <motion.div variants={fadeUp} className="max-w-4xl">
            <SectionLabel>Integration v1</SectionLabel>
            <h1 className="mt-5 font-serif text-4xl leading-tight text-foreground sm:text-5xl lg:text-6xl safe-title">
              {SAHAJA_STABILIZATION_THESIS.title}
            </h1>
            <p className="mt-4 max-w-3xl text-lg text-primary/75 safe-copy">{SAHAJA_STABILIZATION_THESIS.subtitle}</p>
            <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg safe-copy">
              {SAHAJA_STABILIZATION_THESIS.body}
            </p>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-10 grid gap-4 lg:grid-cols-[1.2fr_.8fr]">
            <div className="rounded-[1.75rem] border border-primary/10 bg-primary/[0.04] p-5 sm:p-6 safe-card">
              <h2 className="font-serif text-2xl text-foreground safe-title">Operational principle</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground safe-copy">{SAHAJA_STABILIZATION_THESIS.principle}</p>
            </div>
            <div className="rounded-[1.75rem] border border-white/[0.08] bg-card/35 p-5 sm:p-6 safe-card">
              <h2 className="font-serif text-2xl text-foreground safe-title">Stabilization flow</h2>
              <ol className="mt-4 space-y-2 text-sm text-muted-foreground safe-copy">
                {SAHAJA_STABILIZATION_THESIS.flow.map((step, index) => (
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
          {SAHAJA_PHASES.map((phase, index) => (
            <motion.article
              key={phase.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.72, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-[1.75rem] border border-white/[0.08] bg-card/35 p-5 sm:p-6 shadow-2xl shadow-black/10 safe-card"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-primary/25 bg-primary/10 font-serif text-sm text-primary">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-[10px] uppercase tracking-[0.24em] text-muted-foreground">Phase</span>
              </div>
              <h3 className="mt-4 font-serif text-2xl text-foreground safe-title">{phase.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground safe-copy">{phase.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {phase.markers.map((marker) => (
                  <Pill key={marker}>{marker}</Pill>
                ))}
              </div>
            </motion.article>
          ))}
        </section>

        <section className="mt-16 grid gap-6 lg:grid-cols-2 min-w-0">
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.72 }}
            className="rounded-[1.75rem] border border-white/[0.08] bg-card/35 p-5 sm:p-7 safe-card"
          >
            <SectionLabel>Stabilization gates</SectionLabel>
            <h2 className="mt-4 font-serif text-3xl text-foreground safe-title">What must be true before sahaja language is trusted</h2>
            <div className="mt-6 space-y-4">
              {SAHAJA_GATES.map((gate) => (
                <div key={gate.name} className="rounded-2xl border border-white/8 bg-background/35 p-4">
                  <div className="font-medium text-primary safe-copy">{gate.name}</div>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground safe-copy">{gate.rule}</p>
                </div>
              ))}
            </div>
          </motion.article>

          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.72, delay: 0.08 }}
            className="rounded-[1.75rem] border border-primary/10 bg-primary/[0.04] p-5 sm:p-7 safe-card"
          >
            <SectionLabel>Not the same as</SectionLabel>
            <h2 className="mt-4 font-serif text-3xl text-foreground safe-title">Misidentifications that must be rejected</h2>
            <div className="mt-6 space-y-3">
              {SAHAJA_NOT_SAME_AS.map((item) => (
                <div key={item} className="rounded-2xl border border-white/8 bg-background/35 p-4 text-sm leading-relaxed text-foreground/90 safe-copy">
                  {item}
                </div>
              ))}
            </div>
          </motion.article>
        </section>

        <section className="mt-16">
          <SectionLabel>Tradition bridges</SectionLabel>
          <h2 className="mt-4 font-serif text-3xl text-foreground safe-title">How different lineages describe stable living realization</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
            {SAHAJA_TRADITIONAL_BRIDGES.map((item) => (
              <div key={item.tradition} className="rounded-[1.5rem] border border-white/8 bg-card/30 p-5 safe-card">
                <h3 className="font-serif text-xl text-primary safe-title">{item.tradition}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground safe-copy">{item.role}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16 grid gap-6 lg:grid-cols-[1.02fr_.98fr] min-w-0">
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.72 }}
            className="rounded-[1.75rem] border border-white/[0.08] bg-card/35 p-5 sm:p-7 safe-card"
          >
            <SectionLabel>Integration markers</SectionLabel>
            <h2 className="mt-4 font-serif text-3xl text-foreground safe-title">How the realization proves itself in ordinary life</h2>
            <div className="mt-6 space-y-4">
              {SAHAJA_INTEGRATION.signs.map((sign) => (
                <div key={sign} className="rounded-2xl border border-white/8 bg-background/35 p-4 text-sm leading-relaxed text-foreground/90 safe-copy">
                  {sign}
                </div>
              ))}
            </div>
          </motion.article>

          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.72, delay: 0.08 }}
            className="rounded-[1.75rem] border border-amber-500/15 bg-amber-950/10 p-5 sm:p-7 safe-card"
          >
            <SectionLabel>Warning signs</SectionLabel>
            <h2 className="mt-4 font-serif text-3xl text-foreground safe-title">When the container is being exceeded</h2>
            <div className="mt-6 space-y-3">
              {SAHAJA_INTEGRATION.redFlags.map((flag) => (
                <div key={flag} className="rounded-2xl border border-amber-500/15 bg-background/35 p-4 text-sm leading-relaxed text-amber-100/85 safe-copy">
                  {flag}
                </div>
              ))}
            </div>
            <div className="mt-5 rounded-2xl border border-white/8 bg-background/35 p-4 text-sm leading-relaxed text-muted-foreground safe-copy">
              {SAHAJA_INTEGRATION.lifeTest}
            </div>
          </motion.article>
        </section>

        <section className="mt-16 rounded-[1.75rem] border border-white/8 bg-background/30 p-5 sm:p-7 safe-card">
          <SectionLabel>Command links</SectionLabel>
          <h2 className="mt-4 font-serif text-3xl text-foreground safe-title">Study stabilization inside the larger operating system</h2>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground safe-copy">
            Sahaja is the final proof of the river: the transformation remains alive after the session ends. Use the kernel, diagnosis, prescription, and kundalini maps to understand how the path matures into unforced living.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/human-architecture" className="rounded-full border border-primary/30 bg-primary/10 px-5 py-3 text-xs uppercase tracking-[0.18em] text-primary transition hover:bg-primary/15 safe-tap-target">
              Open the kernel
            </Link>
            <Link href="/diagnostic-engine" className="rounded-full border border-white/10 bg-white/[0.03] px-5 py-3 text-xs uppercase tracking-[0.18em] text-muted-foreground transition hover:text-foreground safe-tap-target">
              Review diagnostics
            </Link>
            <Link href="/prescription-engine" className="rounded-full border border-white/10 bg-white/[0.03] px-5 py-3 text-xs uppercase tracking-[0.18em] text-muted-foreground transition hover:text-foreground safe-tap-target">
              Review prescriptions
            </Link>
            <Link href="/kundalini-process" className="rounded-full border border-white/10 bg-white/[0.03] px-5 py-3 text-xs uppercase tracking-[0.18em] text-muted-foreground transition hover:text-foreground safe-tap-target">
              Study kundalini
            </Link>
            <Link href="/knowledge-wings" className="rounded-full border border-white/10 bg-white/[0.03] px-5 py-3 text-xs uppercase tracking-[0.18em] text-muted-foreground transition hover:text-foreground safe-tap-target">
              Knowledge wings
            </Link>
            <Link href="/evolution-engine" className="rounded-full border border-white/10 bg-white/[0.03] px-5 py-3 text-xs uppercase tracking-[0.18em] text-muted-foreground transition hover:text-foreground safe-tap-target">
              Evolution engine
            </Link>
          </div>
        </section>

        <div className="mt-16">
          <SafetyScopeNotice variant="compact" id="sahaja-stabilization-safety-scope" />
        </div>
      </main>
    </article>
  );
}
