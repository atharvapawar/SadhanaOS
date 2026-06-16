import { Link } from "wouter";
import { motion, type Variants } from "framer-motion";
import { SafetyScopeNotice } from "@/components/safety-scope-notice";
import {
  DEATH_LIBERATION_MAP,
  DEATH_LIBERATION_PRINCIPLES,
  DEATH_LIBERATION_PROTOCOLS,
  DEATH_LIBERATION_RED_LINES,
  type DeathLiberationMapItem,
} from "@/data/death-liberation";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 22, filter: "blur(4px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const } },
};

const safetyTone: Record<DeathLiberationMapItem["safety"], string> = {
  Study: "border-emerald-700/25 bg-emerald-900/12 text-emerald-300/85",
  Contemplation: "border-primary/25 bg-primary/10 text-primary/85",
  "Family/Lineage Guided": "border-sky-700/25 bg-sky-900/12 text-sky-300/85",
  Protected: "border-amber-600/30 bg-amber-900/14 text-amber-300/90",
};

const toneLabel: Record<DeathLiberationMapItem["tone"], string> = {
  Doctrine: "text-violet-300/80",
  Prana: "text-cyan-300/80",
  Karma: "text-orange-300/80",
  Liberation: "text-primary/85",
  Ritual: "text-rose-300/80",
};

export default function DeathLiberation() {
  return (
    <article className="min-h-screen min-w-0 overflow-x-hidden">
      <section className="relative overflow-hidden border-b border-white/[0.05] pb-20 pt-20 sm:pt-28">
        <div className="pointer-events-none absolute inset-0">
          <div
            className="absolute left-1/2 top-0 h-[460px] w-[760px] -translate-x-1/2 rounded-full opacity-[0.085]"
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
            Death, Prana Exit & Liberation
          </motion.p>
          <motion.h1 variants={fadeUp} className="mb-6 font-serif text-4xl leading-[1.08] text-foreground sm:text-5xl md:text-6xl safe-title">
            Study death to purify life,
            <span className="text-primary italic"> not to predict another soul.</span>
          </motion.h1>
          <motion.p variants={fadeUp} className="max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg safe-copy">
            This protected doctrine wing maps jiva, subtle continuity, prana withdrawal, udana, final remembrance,
            karma, loka, rebirth, grief support, and moksha. It is traditional metaphysical literacy — not fear,
            prediction, ritual authority, or medical guidance.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
            <Link href="/knowledge-wings" className="rounded-full border border-primary/40 bg-primary/10 px-5 py-2.5 text-xs uppercase tracking-widest text-primary transition hover:bg-primary/15 safe-tap-target safe-copy">
              Back to Knowledge Wings
            </Link>
            <Link href="/spiritual-experiences" className="rounded-full border border-white/10 bg-white/[0.025] px-5 py-2.5 text-xs uppercase tracking-widest text-muted-foreground transition hover:border-primary/20 hover:text-foreground safe-tap-target safe-copy">
              Experiences vs Realization
            </Link>
            <Link href="/daily-sadhana" className="rounded-full border border-white/10 bg-white/[0.025] px-5 py-2.5 text-xs uppercase tracking-widest text-muted-foreground transition hover:border-primary/20 hover:text-foreground safe-tap-target safe-copy">
              Daily Remembrance
            </Link>
          </motion.div>
        </motion.div>
      </section>

      <div className="container mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 min-w-0">
        <section className="mb-14 sm:mb-20">
          <SafetyScopeNotice variant="full" id="death-liberation-safety-scope" />
        </section>

        <section className="mb-14 sm:mb-20">
          <SectionHeading eyebrow="Operating Principles" title="The doctrine must make life cleaner, kinder, and freer" />
          <div className="grid gap-4 md:grid-cols-2 min-w-0">
            {DEATH_LIBERATION_PRINCIPLES.map((principle, index) => (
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
          <SectionHeading eyebrow="Protected Doctrine Map" title="Nine chambers from right view to moksha" />
          <div className="space-y-5 min-w-0">
            {DEATH_LIBERATION_MAP.map((item, index) => (
              <motion.article
                key={item.id}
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
                        Chamber {String(item.number).padStart(2, "0")}
                      </span>
                      <span className={`rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-widest ${safetyTone[item.safety]}`}>
                        {item.safety}
                      </span>
                      <span className={`text-[10px] font-semibold uppercase tracking-widest safe-copy ${toneLabel[item.tone]}`}>
                        {item.tone}
                      </span>
                    </div>
                    <h3 className="font-serif text-2xl text-foreground safe-title">{item.title}</h3>
                    <p className="mt-1 text-sm italic text-primary/55 safe-copy">{item.sanskrit}</p>
                  </div>
                  <p className="max-w-xl text-sm leading-relaxed text-foreground/70 safe-copy">{item.essence}</p>
                </div>

                <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4 min-w-0">
                  <InfoBlock label="Traditional Lens" value={item.traditionalLens} />
                  <InfoBlock label="Not Prediction" value={item.notPrediction} />
                  <InfoList title="Living Practice" items={item.livingPractice} />
                  <InfoBlock label="Protected Boundary" value={item.protectedBoundary} tone="warn" />
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {item.riverLinks.map((link) => (
                    <span key={link} className="rounded-full border border-white/10 bg-white/[0.025] px-3 py-1 text-[10px] uppercase tracking-widest text-muted-foreground safe-copy">
                      {link}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="mb-14 grid gap-5 lg:grid-cols-[0.85fr_1.15fr] sm:mb-20 min-w-0">
          <div className="rounded-[2rem] border border-amber-600/20 bg-amber-950/10 p-6 sm:p-8 safe-card min-w-0">
            <div className="mb-4 text-[10px] font-semibold uppercase tracking-widest text-amber-300/70 safe-copy">Red Lines</div>
            <h2 className="mb-4 font-serif text-2xl text-foreground safe-title">Death doctrine must never become fear, prediction, or control.</h2>
            <p className="text-sm leading-relaxed text-foreground/70 safe-copy">
              These boundaries keep the wing compassionate and sane. The purpose is remembrance, humility, and liberation-oriented living.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 min-w-0">
            {DEATH_LIBERATION_RED_LINES.map((line) => (
              <div key={line} className="rounded-2xl border border-destructive/18 bg-destructive/[0.035] p-4 text-sm leading-relaxed text-foreground/72 safe-card safe-copy">
                {line}
              </div>
            ))}
          </div>
        </section>

        <section>
          <SectionHeading eyebrow="Living Protocols" title="Three ways to let this doctrine transform daily life" />
          <div className="grid gap-4 md:grid-cols-3 min-w-0">
            {DEATH_LIBERATION_PROTOCOLS.map((protocol) => (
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

function InfoBlock({ label, value, tone = "default" }: { label: string; value: string; tone?: "default" | "warn" }) {
  return (
    <div className={`rounded-2xl border p-4 min-w-0 ${tone === "warn" ? "border-amber-600/18 bg-amber-950/10" : "border-white/8 bg-white/[0.025]"}`}>
      <h4 className={`mb-2 text-[10px] font-semibold uppercase tracking-widest safe-copy ${tone === "warn" ? "text-amber-300/70" : "text-primary/50"}`}>
        {label}
      </h4>
      <p className="text-sm leading-relaxed text-foreground/72 safe-copy">{value}</p>
    </div>
  );
}

function InfoList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-2xl border border-white/8 bg-white/[0.025] p-4 min-w-0">
      <h4 className="mb-2 text-[10px] font-semibold uppercase tracking-widest text-primary/50 safe-copy">{title}</h4>
      <ul className="space-y-2 text-sm leading-relaxed text-foreground/72 safe-copy">
        {items.map((item) => (
          <li key={item} className="flex gap-2">
            <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-primary/65" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
