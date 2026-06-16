import { Link } from "wouter";
import { motion, type Variants } from "framer-motion";
import { SafetyScopeNotice } from "@/components/safety-scope-notice";
import {
  BONDAGE_CHAIN,
  FIVE_KLESHAS,
  KARMA_INQUIRY_PROMPTS,
  KARMA_MAP_PRINCIPLES,
  KARMA_SAFETY_BOUNDARIES,
  KARMA_TYPES,
  PURIFICATION_LANES,
} from "@/data/karma-map";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 22, filter: "blur(4px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const } },
};

export default function KarmaMap() {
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
            <Link href="/daily-sadhana" className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs uppercase tracking-widest text-muted-foreground transition hover:text-foreground safe-tap-target">
              Daily Sadhana
            </Link>
            <Link href="/antaraya-obstacles" className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs uppercase tracking-widest text-muted-foreground transition hover:text-foreground safe-tap-target">
              Obstacles Map
            </Link>
          </motion.div>

          <motion.p variants={fadeUp} className="mb-4 text-xs uppercase tracking-[0.35em] text-primary/70 safe-copy">
            Karma, Samskara, Vasana & Klesha Map
          </motion.p>
          <motion.h1 variants={fadeUp} className="max-w-4xl font-serif text-4xl leading-tight text-foreground sm:text-5xl lg:text-6xl safe-title">
            From Hidden Impression to Freedom in Action
          </motion.h1>
          <motion.p variants={fadeUp} className="mt-6 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg safe-copy">
            This wing maps how mis-seeing becomes identity, how identity creates reaction, how reaction leaves impressions, and how the whole cycle can be purified through yama, niyama, mantra, meditation, karma yoga, bhakti, and jnana.
          </motion.p>
        </motion.div>
      </section>

      <main className="container mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 min-w-0">
        <SafetyScopeNotice />

        <section className="mt-10 grid gap-4 md:grid-cols-2">
          {KARMA_MAP_PRINCIPLES.map((principle) => (
            <motion.div key={principle.title} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} className="rounded-[2rem] border border-white/10 bg-card/25 p-6 safe-card">
              <h2 className="font-serif text-xl text-foreground safe-title">{principle.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground safe-copy">{principle.body}</p>
            </motion.div>
          ))}
        </section>

        <section className="mt-16 rounded-[2.5rem] border border-primary/20 bg-gradient-to-br from-primary/[0.08] via-card/25 to-background p-6 sm:p-8 safe-card">
          <p className="text-xs uppercase tracking-[0.28em] text-primary/60 safe-copy">Bondage Chain</p>
          <h2 className="mt-2 font-serif text-3xl text-foreground safe-title">How a pattern becomes “me”</h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground safe-copy">
            This is the subtle psychology behind the river: the seeker does not only need better habits; the seeker must see how habit becomes identity and how identity becomes karmic momentum.
          </p>

          <div className="mt-8 space-y-4">
            {BONDAGE_CHAIN.map((node, index) => (
              <motion.article key={`${node.sanskrit}-${node.step}`} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} className="grid gap-4 rounded-[2rem] border border-white/10 bg-black/15 p-5 lg:grid-cols-[auto,1fr] safe-card">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-primary/10 font-serif text-lg text-primary">
                  {index + 1}
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="font-serif text-2xl text-foreground safe-title">{node.sanskrit}</h3>
                    <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[10px] uppercase tracking-widest text-muted-foreground safe-copy">{node.step}</span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-foreground/80 safe-copy">{node.meaning}</p>
                  <div className="mt-4 grid gap-3 md:grid-cols-2">
                    <div className="rounded-2xl border border-red-300/10 bg-red-950/10 p-4">
                      <p className="text-[10px] uppercase tracking-widest text-red-200/70 safe-copy">How it binds</p>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground safe-copy">{node.howItBinds}</p>
                    </div>
                    <div className="rounded-2xl border border-primary/15 bg-primary/[0.04] p-4">
                      <p className="text-[10px] uppercase tracking-widest text-primary/60 safe-copy">Purification key</p>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground safe-copy">{node.purificationKey}</p>
                    </div>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {node.stageAnchors.map((stage) => (
                      <Link key={stage} href={`/stage/${stage}`} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] uppercase tracking-widest text-muted-foreground transition hover:border-primary/30 hover:text-primary safe-tap-target">
                        Stage {stage}
                      </Link>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <div className="mb-6">
            <p className="text-xs uppercase tracking-[0.28em] text-primary/55 safe-copy">Pancha Klesha</p>
            <h2 className="mt-2 font-serif text-3xl text-foreground safe-title">Five root afflictions behind karmic repetition</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-5">
            {FIVE_KLESHAS.map((klesha) => (
              <motion.article key={klesha.name} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} className="rounded-[2rem] border border-white/10 bg-card/25 p-5 safe-card min-w-0">
                <p className="text-[10px] uppercase tracking-widest text-primary/55 safe-copy">{klesha.sanskrit}</p>
                <h3 className="mt-2 font-serif text-2xl text-foreground safe-title">{klesha.name}</h3>
                <p className="mt-2 text-xs uppercase tracking-widest text-muted-foreground safe-copy">{klesha.root}</p>
                <p className="mt-4 text-sm leading-relaxed text-foreground/75 safe-copy">{klesha.modernExpression}</p>
                <p className="mt-4 text-sm leading-relaxed text-amber-200/75 safe-copy"><span className="text-primary/70">Correction:</span> {klesha.yogicCorrection}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {klesha.notSameAs.map((term) => (
                    <span key={term} className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[10px] text-muted-foreground safe-copy">not {term}</span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="mt-16 grid gap-6 lg:grid-cols-2">
          <div className="rounded-[2rem] border border-white/10 bg-card/25 p-6 safe-card">
            <p className="text-xs uppercase tracking-[0.28em] text-primary/55 safe-copy">Karma Types</p>
            <h2 className="mt-2 font-serif text-2xl text-foreground safe-title">Destiny language without fatalism</h2>
            <div className="mt-6 space-y-4">
              {KARMA_TYPES.map((type) => (
                <div key={type.name} className="rounded-2xl border border-white/10 bg-black/15 p-4">
                  <p className="text-[10px] uppercase tracking-widest text-primary/55 safe-copy">{type.sanskrit}</p>
                  <h3 className="mt-1 font-serif text-xl text-foreground safe-title">{type.name}</h3>
                  <p className="mt-2 text-sm text-foreground/75 safe-copy">{type.meaning}</p>
                  <p className="mt-3 text-sm text-amber-200/75 safe-copy"><span className="text-primary/70">Mistake:</span> {type.seekerMistake}</p>
                  <p className="mt-2 text-sm text-muted-foreground safe-copy"><span className="text-primary/70">Wise response:</span> {type.wiseResponse}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-card/25 p-6 safe-card">
            <p className="text-xs uppercase tracking-[0.28em] text-primary/55 safe-copy">Safety Boundaries</p>
            <h2 className="mt-2 font-serif text-2xl text-foreground safe-title">How not to misuse karma teaching</h2>
            <div className="mt-6 space-y-3">
              {KARMA_SAFETY_BOUNDARIES.map((boundary) => (
                <div key={boundary} className="rounded-2xl border border-red-300/15 bg-red-950/10 p-4 text-sm leading-relaxed text-amber-100/80 safe-copy">
                  {boundary}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-16">
          <div className="mb-6">
            <p className="text-xs uppercase tracking-[0.28em] text-primary/55 safe-copy">Purification Lanes</p>
            <h2 className="mt-2 font-serif text-3xl text-foreground safe-title">How the 18-stage river cleans the karmic mechanism</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {PURIFICATION_LANES.map((lane) => (
              <motion.article key={lane.title} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} className="rounded-[2rem] border border-white/10 bg-background/60 p-5 safe-card min-w-0">
                <p className="text-[10px] uppercase tracking-widest text-primary/55 safe-copy">{lane.stageAnchor}</p>
                <h3 className="mt-2 font-serif text-xl text-foreground safe-title">{lane.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground safe-copy"><span className="text-primary/70">Purifies:</span> {lane.whatItPurifies}</p>
                <p className="mt-3 text-sm leading-relaxed text-foreground/75 safe-copy"><span className="text-primary/70">Method:</span> {lane.method}</p>
                <p className="mt-3 text-sm leading-relaxed text-amber-200/75 safe-copy">{lane.integration}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="mt-16 grid gap-6 lg:grid-cols-[1fr,0.8fr]">
          <div className="rounded-[2rem] border border-primary/20 bg-primary/[0.05] p-6 safe-card">
            <p className="text-xs uppercase tracking-[0.28em] text-primary/60 safe-copy">Inquiry Prompts</p>
            <h2 className="mt-2 font-serif text-2xl text-foreground safe-title">A gentle mirror for pattern-work</h2>
            <div className="mt-6 grid gap-3 md:grid-cols-2">
              {KARMA_INQUIRY_PROMPTS.map((prompt) => (
                <div key={prompt} className="rounded-2xl border border-white/10 bg-black/15 p-4 text-sm leading-relaxed text-muted-foreground safe-copy">
                  {prompt}
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-card/25 p-6 safe-card">
            <p className="text-xs uppercase tracking-[0.28em] text-primary/55 safe-copy">Integration Mantra</p>
            <h2 className="mt-2 font-serif text-2xl text-foreground safe-title">Act, offer, learn, release</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground safe-copy">
              Karma Yoga does not remove action from life. It removes the demand that action complete the separate self. The liberated direction is not inaction; it is clean action without identity residue.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/sacred-practice" className="rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-xs uppercase tracking-widest text-primary transition hover:bg-primary/15 safe-tap-target">Sacred Practice</Link>
              <Link href="/consciousness-states" className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs uppercase tracking-widest text-muted-foreground transition hover:text-foreground safe-tap-target">Vedantic View</Link>
              <Link href="/do-not-do" className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs uppercase tracking-widest text-muted-foreground transition hover:text-foreground safe-tap-target">Safety Temple</Link>
            </div>
          </div>
        </section>
      </main>
    </article>
  );
}
