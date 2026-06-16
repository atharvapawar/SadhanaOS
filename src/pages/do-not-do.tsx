import { Link } from "wouter";
import { motion, type Variants } from "framer-motion";
import { SafetyScopeNotice } from "@/components/safety-scope-notice";
import {
  DO_NOT_DO_RULES,
  SAFETY_TEMPLE_MANTRA,
  SAFETY_TEMPLE_PRINCIPLES,
  SAFETY_TEMPLE_PROTOCOLS,
  type DoNotDoRule,
} from "@/data/do-not-do-safety";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 22, filter: "blur(4px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const } },
};

const severityTone: Record<DoNotDoRule["severity"], string> = {
  Pause: "border-primary/25 bg-primary/10 text-primary/85",
  "Teacher-Guided": "border-sky-700/25 bg-sky-900/12 text-sky-300/85",
  "Do-Not-DIY": "border-amber-600/30 bg-amber-900/14 text-amber-300/90",
  "Seek Support": "border-destructive/25 bg-destructive/10 text-red-300/90",
};

const domainTone: Record<DoNotDoRule["domain"], string> = {
  Breath: "text-cyan-300/80",
  Energy: "text-amber-300/80",
  Body: "text-emerald-300/80",
  Teacher: "text-violet-300/80",
  Mind: "text-primary/85",
  Doctrine: "text-rose-300/80",
  Life: "text-orange-300/80",
};

export default function DoNotDoSafetyTemple() {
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
          transition={{ staggerChildren: 0.08 }}
        >
          <motion.p variants={fadeUp} className="mb-6 text-[11px] font-semibold uppercase tracking-[0.24em] text-primary/60 safe-copy">
            Do-Not-Do Safety Temple
          </motion.p>
          <motion.h1 variants={fadeUp} className="mb-6 font-serif text-4xl leading-[1.08] text-foreground sm:text-5xl md:text-6xl safe-title">
            The strongest practice is the one
            <span className="text-primary italic"> the seeker is ready to carry.</span>
          </motion.h1>
          <motion.p variants={fadeUp} className="max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg safe-copy">
            This safety temple centralizes the protective boundaries around forceful pranayama, kundalini-chasing,
            advanced kriya, exotic mudra, siddhi obsession, fake-guru manipulation, spiritual bypassing, and medical neglect.
            It is not fear. It is the sacred container that keeps depth from becoming harm.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
            <Link href="/knowledge-wings" className="rounded-full border border-primary/40 bg-primary/10 px-5 py-2.5 text-xs uppercase tracking-widest text-primary transition hover:bg-primary/15 safe-tap-target safe-copy">
              Back to Knowledge Wings
            </Link>
            <Link href="/adhikara-readiness" className="rounded-full border border-white/10 bg-white/[0.025] px-5 py-2.5 text-xs uppercase tracking-widest text-muted-foreground transition hover:border-primary/20 hover:text-foreground safe-tap-target safe-copy">
              Readiness System
            </Link>
            <Link href="/command-temple" className="rounded-full border border-white/10 bg-white/[0.025] px-5 py-2.5 text-xs uppercase tracking-widest text-muted-foreground transition hover:border-primary/20 hover:text-foreground safe-tap-target safe-copy">
              Practice Safety
            </Link>
          </motion.div>
        </motion.div>
      </section>

      <div className="container mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 min-w-0">
        <section className="mb-14 sm:mb-20">
          <SafetyScopeNotice variant="full" id="do-not-do-safety-scope" />
        </section>

        <section className="mb-14 sm:mb-20">
          <SectionHeading eyebrow="Operating Principles" title="Boundaries are part of the path, not a limitation of the path" />
          <div className="grid gap-4 md:grid-cols-2 min-w-0">
            {SAFETY_TEMPLE_PRINCIPLES.map((principle, index) => (
              <motion.article
                key={principle.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: index * 0.04 }}
                className="rounded-3xl border border-primary/12 bg-card/35 p-5 safe-card min-w-0"
              >
                <div className="mb-4 flex h-8 w-8 items-center justify-center rounded-full border border-primary/25 bg-primary/10 text-xs font-semibold text-primary">
                  {index + 1}
                </div>
                <h3 className="mb-3 font-serif text-xl text-foreground safe-title">{principle.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground safe-copy">{principle.body}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="mb-14 sm:mb-20">
          <SectionHeading eyebrow="Protective Boundaries" title="Twelve do-not-do rules for powerful but safe sadhana" />
          <div className="space-y-5 min-w-0">
            {DO_NOT_DO_RULES.map((rule, index) => (
              <motion.article
                key={rule.id}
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
                        Boundary {String(rule.number).padStart(2, "0")}
                      </span>
                      <span className={`rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-widest ${severityTone[rule.severity]}`}>
                        {rule.severity}
                      </span>
                      <span className={`text-[10px] font-semibold uppercase tracking-widest safe-copy ${domainTone[rule.domain]}`}>
                        {rule.domain}
                      </span>
                    </div>
                    <h3 className="font-serif text-2xl text-foreground safe-title">{rule.title}</h3>
                  </div>
                  <p className="max-w-xl text-sm leading-relaxed text-foreground/70 safe-copy">{rule.doNot}</p>
                </div>

                <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4 min-w-0">
                  <InfoBlock label="Why This Protects You" value={rule.why} />
                  <InfoList title="Safer Replacement" items={rule.saferReplacement} />
                  <InfoList title="Stop Signals" items={rule.stopSignals} tone="warn" />
                  <InfoList title="River Links" items={rule.riverLinks} />
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="mb-14 grid gap-5 lg:grid-cols-[0.85fr_1.15fr] sm:mb-20 min-w-0">
          <div className="rounded-[2rem] border border-primary/20 bg-primary/[0.055] p-6 sm:p-8 safe-card min-w-0">
            <div className="mb-4 text-[10px] font-semibold uppercase tracking-widest text-primary/65 safe-copy">Grounding Protocols</div>
            <h2 className="mb-4 font-serif text-2xl text-foreground safe-title">When intensity appears, choose the correct lane.</h2>
            <p className="text-sm leading-relaxed text-foreground/70 safe-copy">
              The question is not “Can I push through?” The question is “Which response preserves dharma, clarity, health, and humility?”
            </p>
          </div>
          <div className="grid gap-3 min-w-0">
            {SAFETY_TEMPLE_PROTOCOLS.map((protocol) => (
              <div key={protocol.title} className="rounded-2xl border border-white/10 bg-white/[0.025] p-4 safe-card min-w-0">
                <h3 className="font-serif text-lg text-foreground safe-title">{protocol.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground safe-copy">{protocol.when}</p>
                <ul className="mt-3 space-y-2">
                  {protocol.steps.map((step) => (
                    <li key={step} className="flex gap-2 text-sm leading-relaxed text-foreground/72 safe-copy">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/70" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-[2rem] border border-amber-600/20 bg-amber-950/10 p-6 sm:p-8 safe-card min-w-0">
          <div className="mb-4 text-[10px] font-semibold uppercase tracking-widest text-amber-300/70 safe-copy">Safety Mantra</div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {SAFETY_TEMPLE_MANTRA.map((line) => (
              <div key={line} className="rounded-2xl border border-amber-500/15 bg-black/15 p-4 text-center font-serif text-base text-foreground/82 safe-copy">
                {line}
              </div>
            ))}
          </div>
          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted-foreground safe-copy">
            This temple is the protective ring around Prana Vidya, Tantra Clarity, Siddhi doctrine, Death & Liberation, and every advanced wing. It keeps Sadhana OS deep without making it reckless.
          </p>
        </section>
      </div>
    </article>
  );
}

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-8 max-w-3xl min-w-0">
      <div className="mb-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-primary/55 safe-copy">{eyebrow}</div>
      <h2 className="font-serif text-3xl leading-tight text-foreground sm:text-4xl safe-title">{title}</h2>
    </div>
  );
}

function InfoBlock({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-4 min-w-0">
      <div className="mb-2 text-[10px] font-semibold uppercase tracking-widest text-primary/45 safe-copy">{label}</div>
      <p className="text-sm leading-relaxed text-foreground/72 safe-copy">{value}</p>
    </div>
  );
}

function InfoList({ title, items, tone = "default" }: { title: string; items: string[]; tone?: "default" | "warn" }) {
  return (
    <div className={`rounded-2xl border p-4 min-w-0 ${tone === "warn" ? "border-amber-600/18 bg-amber-950/10" : "border-white/10 bg-white/[0.025]"}`}>
      <div className={`mb-2 text-[10px] font-semibold uppercase tracking-widest safe-copy ${tone === "warn" ? "text-amber-300/65" : "text-primary/45"}`}>
        {title}
      </div>
      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item} className="flex gap-2 text-sm leading-relaxed text-foreground/72 safe-copy">
            <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${tone === "warn" ? "bg-amber-300/70" : "bg-primary/65"}`} />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
