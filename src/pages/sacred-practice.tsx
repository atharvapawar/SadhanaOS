import { Link } from "wouter";
import { motion, type Variants } from "framer-motion";
import { SafetyScopeNotice } from "@/components/safety-scope-notice";
import {
  SACRED_PRACTICE_DISTORTIONS,
  SACRED_PRACTICE_ELEMENTS,
  SACRED_PRACTICE_INTEGRATION,
  SACRED_PRACTICE_LANES,
  SACRED_PRACTICE_PRINCIPLES,
  SACRED_PRACTICE_PROTECTED_BOUNDARIES,
  SACRED_PRACTICE_SEQUENCE,
} from "@/data/sacred-practice-layer";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 22, filter: "blur(4px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const } },
};

export default function SacredPractice() {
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
            <Link href="/do-not-do" className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs uppercase tracking-widest text-muted-foreground transition hover:text-foreground safe-tap-target">
              Safety Temple
            </Link>
          </motion.div>

          <motion.p variants={fadeUp} className="mb-4 text-xs uppercase tracking-[0.35em] text-primary/70 safe-copy">
            Sacred Practice Layer
          </motion.p>
          <motion.h1 variants={fadeUp} className="max-w-4xl font-serif text-4xl leading-tight text-foreground sm:text-5xl lg:text-6xl safe-title">
            Puja, Japa, Yajna, Sankalpa and Seva as Heart Purification
          </motion.h1>
          <motion.p variants={fadeUp} className="mt-6 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg safe-copy">
            This wing restores the devotional and ritual dimension of Sadhana OS. It does not replace yogic technique; it softens technique into offering so practice becomes humble, embodied, grateful, and integrated into daily life.
          </motion.p>
        </motion.div>
      </section>

      <main className="container mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 min-w-0">
        <SafetyScopeNotice />

        <section className="mt-10 grid gap-4 md:grid-cols-2">
          {SACRED_PRACTICE_PRINCIPLES.map((principle) => (
            <motion.div key={principle.title} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} className="rounded-[2rem] border border-white/10 bg-card/25 p-6 safe-card">
              <h2 className="font-serif text-xl text-foreground safe-title">{principle.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground safe-copy">{principle.body}</p>
            </motion.div>
          ))}
        </section>

        <section className="mt-14">
          <div className="mb-6">
            <p className="text-xs uppercase tracking-[0.28em] text-primary/55 safe-copy">The Sacred Elements</p>
            <h2 className="mt-2 font-serif text-3xl text-foreground safe-title">Nine ways the heart learns to offer</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {SACRED_PRACTICE_ELEMENTS.map((element) => (
              <motion.article key={element.id} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} className="rounded-[2rem] border border-white/10 bg-background/60 p-6 safe-card min-w-0">
                <p className="text-[10px] uppercase tracking-widest text-primary/55 safe-copy">{element.sanskrit}</p>
                <h3 className="mt-2 font-serif text-2xl text-foreground safe-title">{element.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-foreground/75 safe-copy">{element.essence}</p>
                <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted-foreground safe-copy">
                  <p><span className="text-primary/70">Role:</span> {element.practiceRole}</p>
                  <p><span className="text-primary/70">Safe entry:</span> {element.safeEntry}</p>
                  <p><span className="text-primary/70">Depth:</span> {element.deeperUnderstanding}</p>
                  <p><span className="text-primary/70">Avoid:</span> {element.distortionToAvoid}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="mt-16 rounded-[2.5rem] border border-primary/20 bg-gradient-to-br from-primary/[0.08] via-card/25 to-background p-6 sm:p-8 safe-card">
          <div className="mb-6">
            <p className="text-xs uppercase tracking-[0.28em] text-primary/60 safe-copy">Simple Daily Form</p>
            <h2 className="mt-2 font-serif text-3xl text-foreground safe-title">A small sacred practice sequence</h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground safe-copy">
              This is not a complex ritual manual. It is a safe devotional scaffold that can sit before or after daily sadhana.
            </p>
          </div>
          <div className="space-y-4">
            {SACRED_PRACTICE_SEQUENCE.map((step, index) => (
              <div key={step.title} className="grid gap-4 rounded-2xl border border-white/10 bg-black/15 p-5 md:grid-cols-[auto_1fr]">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10 text-sm text-primary">{index + 1}</div>
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="font-serif text-xl text-foreground safe-title">{step.title}</h3>
                    <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[10px] uppercase tracking-widest text-muted-foreground">{step.duration}</span>
                  </div>
                  <p className="mt-3 text-sm text-foreground/75 safe-copy"><span className="text-primary/70">Intention:</span> {step.intention}</p>
                  <p className="mt-2 text-sm text-muted-foreground safe-copy"><span className="text-primary/70">Simple form:</span> {step.simpleForm}</p>
                  <p className="mt-2 text-sm text-muted-foreground safe-copy"><span className="text-primary/70">Depth:</span> {step.depth}</p>
                  <p className="mt-2 text-sm text-amber-200/75 safe-copy"><span className="text-primary/70">Safety:</span> {step.safety}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16 grid gap-6 lg:grid-cols-2">
          <div className="rounded-[2rem] border border-white/10 bg-card/25 p-6 safe-card">
            <p className="text-xs uppercase tracking-[0.28em] text-primary/55 safe-copy">Practice Lanes</p>
            <h2 className="mt-2 font-serif text-2xl text-foreground safe-title">What is open, guided, or protected?</h2>
            <div className="mt-6 space-y-4">
              {SACRED_PRACTICE_LANES.map((lane) => (
                <div key={lane.lane} className="rounded-2xl border border-white/10 bg-black/15 p-4">
                  <h3 className="text-sm font-semibold uppercase tracking-widest text-primary/70 safe-copy">{lane.lane}</h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {lane.items.map((item) => (
                      <span key={item} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-muted-foreground safe-copy">{item}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-card/25 p-6 safe-card">
            <p className="text-xs uppercase tracking-[0.28em] text-primary/55 safe-copy">Distortion Clearing</p>
            <h2 className="mt-2 font-serif text-2xl text-foreground safe-title">Ritual without fear or superstition</h2>
            <div className="mt-6 space-y-4">
              {SACRED_PRACTICE_DISTORTIONS.map((item) => (
                <div key={item.mistaken} className="rounded-2xl border border-white/10 bg-black/15 p-4">
                  <p className="text-sm text-red-200/80 safe-copy">Mistaken: {item.mistaken}</p>
                  <p className="mt-2 text-sm text-emerald-100/80 safe-copy">Clearer: {item.clearer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-16 grid gap-6 lg:grid-cols-2">
          <div className="rounded-[2rem] border border-red-300/20 bg-red-950/15 p-6 safe-card">
            <p className="text-xs uppercase tracking-[0.28em] text-red-200/70 safe-copy">Protected Boundaries</p>
            <h2 className="mt-2 font-serif text-2xl text-foreground safe-title">What Sadhana OS will not turn into public instruction</h2>
            <ul className="mt-5 space-y-3">
              {SACRED_PRACTICE_PROTECTED_BOUNDARIES.map((boundary) => (
                <li key={boundary} className="flex gap-3 text-sm leading-relaxed text-red-50/75 safe-copy">
                  <span className="mt-1 text-red-200/70">•</span>
                  <span>{boundary}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[2rem] border border-primary/20 bg-primary/[0.05] p-6 safe-card">
            <p className="text-xs uppercase tracking-[0.28em] text-primary/60 safe-copy">Life Integration</p>
            <h2 className="mt-2 font-serif text-2xl text-foreground safe-title">Let the whole day become offering</h2>
            <ul className="mt-5 space-y-3">
              {SACRED_PRACTICE_INTEGRATION.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-foreground/75 safe-copy">
                  <span className="mt-1 text-primary/70">✺</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 rounded-2xl border border-white/10 bg-black/15 p-4">
              <p className="font-serif text-lg text-foreground/90 safe-title">Integration Mantra</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground safe-copy">
                May every act become yajna, every word become japa, every result become prasada, and every relationship become an opportunity for bhakti and dharma.
              </p>
            </div>
          </div>
        </section>
      </main>
    </article>
  );
}
