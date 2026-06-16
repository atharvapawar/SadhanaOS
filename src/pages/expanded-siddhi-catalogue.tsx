import { Link } from "wouter";
import { motion, type Variants } from "framer-motion";
import { SafetyScopeNotice } from "@/components/safety-scope-notice";
import {
  BHAGAVATA_ADDITIONAL_PERFECTIONS,
  BHAGAVATA_SECONDARY_SIDDHIS,
  MAHA_SIDDHIS,
  PATANJALI_VIBHUTI_THEMES,
  SIDDHI_DISTORTIONS,
  SIDDHI_INTEGRATION_PROTOCOL,
  SIDDHI_PRINCIPLES,
  SIDDHI_PROTECTED_BOUNDARIES,
  SIXTY_FOUR_CATALOGUE_CATEGORIES,
} from "@/data/expanded-siddhi-catalogue";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 22, filter: "blur(4px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const } },
};

export default function ExpandedSiddhiCatalogue() {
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
            <Link href="/do-not-do" className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs uppercase tracking-widest text-muted-foreground transition hover:text-foreground safe-tap-target">
              Safety Temple
            </Link>
            <Link href="/spiritual-experiences" className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs uppercase tracking-widest text-muted-foreground transition hover:text-foreground safe-tap-target">
              Experience Map
            </Link>
          </motion.div>

          <motion.p variants={fadeUp} className="mb-4 text-xs uppercase tracking-[0.35em] text-primary/70 safe-copy">
            Expanded Siddhi Catalogue
          </motion.p>
          <motion.h1 variants={fadeUp} className="max-w-4xl font-serif text-4xl leading-tight text-foreground sm:text-5xl lg:text-6xl safe-title">
            Siddhis and Vibhutis as Doctrine, Caution, and Ego-Protection
          </motion.h1>
          <motion.p variants={fadeUp} className="mt-6 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg safe-copy">
            This wing explains the traditional siddhi maps without turning them into a practice manual. Powers are studied here to strengthen viveka, protect humility, and keep the river pointed toward liberation rather than display.
          </motion.p>
        </motion.div>
      </section>

      <main className="container mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 min-w-0">
        <SafetyScopeNotice />

        <section className="mt-10 grid gap-4 md:grid-cols-2">
          {SIDDHI_PRINCIPLES.map((principle) => (
            <motion.div key={principle.title} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} className="rounded-[2rem] border border-white/10 bg-card/25 p-6 safe-card">
              <h2 className="font-serif text-xl text-foreground safe-title">{principle.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground safe-copy">{principle.body}</p>
            </motion.div>
          ))}
        </section>

        <section className="mt-14">
          <div className="mb-6">
            <p className="text-xs uppercase tracking-[0.28em] text-primary/55 safe-copy">Eight Maha Siddhis</p>
            <h2 className="mt-2 font-serif text-3xl text-foreground safe-title">The classical great powers, held inside caution</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {MAHA_SIDDHIS.map((item) => (
              <motion.article key={item.name} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} className="rounded-[2rem] border border-white/10 bg-background/60 p-5 safe-card min-w-0">
                <p className="text-[10px] uppercase tracking-widest text-primary/55 safe-copy">{item.sanskrit}</p>
                <h3 className="mt-2 font-serif text-2xl text-foreground safe-title">{item.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-foreground/75 safe-copy">{item.traditionalMeaning}</p>
                <p className="mt-4 text-sm leading-relaxed text-amber-200/75 safe-copy"><span className="text-primary/70">Caution:</span> {item.caution}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="mt-16 rounded-[2.5rem] border border-primary/20 bg-gradient-to-br from-primary/[0.08] via-card/25 to-background p-6 sm:p-8 safe-card">
          <div className="mb-6">
            <p className="text-xs uppercase tracking-[0.28em] text-primary/60 safe-copy">Bhagavata Model</p>
            <h2 className="mt-2 font-serif text-3xl text-foreground safe-title">Ten secondary siddhis and five additional perfections</h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground safe-copy">
              The Bhagavata-style model gives primary, secondary, and additional perfections, but Sadhana OS presents them as traditional categories and cautionary knowledge — not as targets for public practice.
            </p>
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            {BHAGAVATA_SECONDARY_SIDDHIS.map((item) => (
              <div key={item.name} className="rounded-2xl border border-white/10 bg-black/15 p-4">
                <p className="text-[10px] uppercase tracking-widest text-primary/55 safe-copy">{item.sanskrit}</p>
                <h3 className="mt-1 font-serif text-xl text-foreground safe-title">{item.name}</h3>
                <p className="mt-2 text-sm text-foreground/75 safe-copy">{item.traditionalMeaning}</p>
                <p className="mt-2 text-sm text-amber-200/75 safe-copy">{item.caution}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {BHAGAVATA_ADDITIONAL_PERFECTIONS.map((item) => (
              <div key={item.name} className="rounded-2xl border border-primary/15 bg-primary/[0.04] p-4">
                <h3 className="font-serif text-lg text-foreground safe-title">{item.name}</h3>
                <p className="mt-2 text-xs uppercase tracking-widest text-primary/50 safe-copy">{item.sanskrit}</p>
                <p className="mt-3 text-sm text-muted-foreground safe-copy">{item.traditionalMeaning}</p>
                <p className="mt-3 text-xs leading-relaxed text-amber-200/75 safe-copy">{item.caution}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16 grid gap-6 lg:grid-cols-2">
          <div className="rounded-[2rem] border border-white/10 bg-card/25 p-6 safe-card">
            <p className="text-xs uppercase tracking-[0.28em] text-primary/55 safe-copy">Patanjali Vibhuti Pada</p>
            <h2 className="mt-2 font-serif text-2xl text-foreground safe-title">Samyama is not a public power manual</h2>
            <div className="mt-6 space-y-4">
              {PATANJALI_VIBHUTI_THEMES.map((theme) => (
                <div key={theme.title} className="rounded-2xl border border-white/10 bg-black/15 p-4">
                  <h3 className="font-serif text-lg text-foreground safe-title">{theme.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground safe-copy">{theme.orientation}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {theme.examples.map((example) => (
                      <span key={example} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-muted-foreground safe-copy">{example}</span>
                    ))}
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-amber-200/75 safe-copy">{theme.safety}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-card/25 p-6 safe-card">
            <p className="text-xs uppercase tracking-[0.28em] text-primary/55 safe-copy">64 Siddhis</p>
            <h2 className="mt-2 font-serif text-2xl text-foreground safe-title">Comparative catalogue, not fixed universal canon</h2>
            <div className="mt-6 space-y-4">
              {SIXTY_FOUR_CATALOGUE_CATEGORIES.map((category) => (
                <div key={category.title} className="rounded-2xl border border-white/10 bg-black/15 p-4">
                  <h3 className="font-serif text-lg text-foreground safe-title">{category.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground safe-copy">{category.orientation}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {category.examples.map((example) => (
                      <span key={example} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-muted-foreground safe-copy">{example}</span>
                    ))}
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-amber-200/75 safe-copy">{category.safety}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-16 grid gap-6 lg:grid-cols-2">
          <div className="rounded-[2rem] border border-white/10 bg-card/25 p-6 safe-card">
            <p className="text-xs uppercase tracking-[0.28em] text-primary/55 safe-copy">Distortion Clearing</p>
            <h2 className="mt-2 font-serif text-2xl text-foreground safe-title">Siddhi does not equal realization</h2>
            <div className="mt-6 space-y-4">
              {SIDDHI_DISTORTIONS.map((item) => (
                <div key={item.mistakenView} className="rounded-2xl border border-white/10 bg-black/15 p-4">
                  <p className="text-sm text-red-200/80 safe-copy">Mistaken: {item.mistakenView}</p>
                  <p className="mt-2 text-sm text-emerald-100/80 safe-copy">Clearer: {item.clearerView}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-red-300/20 bg-red-950/15 p-6 safe-card">
            <p className="text-xs uppercase tracking-[0.28em] text-red-200/70 safe-copy">Protected Boundaries</p>
            <h2 className="mt-2 font-serif text-2xl text-foreground safe-title">What Sadhana OS will not teach</h2>
            <ul className="mt-6 space-y-3 text-sm leading-relaxed text-red-100/80 safe-copy">
              {SIDDHI_PROTECTED_BOUNDARIES.map((boundary) => (
                <li key={boundary} className="rounded-2xl border border-red-200/10 bg-black/15 p-4">{boundary}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mt-16 rounded-[2rem] border border-primary/20 bg-primary/[0.06] p-6 sm:p-8 safe-card">
          <p className="text-xs uppercase tracking-[0.28em] text-primary/60 safe-copy">Integration Protocol</p>
          <h2 className="mt-2 font-serif text-3xl text-foreground safe-title">How to respond when siddhi fascination appears</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {SIDDHI_INTEGRATION_PROTOCOL.map((step, index) => (
              <div key={step} className="rounded-2xl border border-white/10 bg-black/15 p-5">
                <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10 text-sm text-primary">{index + 1}</div>
                <p className="text-sm leading-relaxed text-muted-foreground safe-copy">{step}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16 rounded-[2.5rem] border border-white/10 bg-card/25 p-6 sm:p-8 safe-card">
          <p className="text-xs uppercase tracking-[0.28em] text-primary/55 safe-copy">Return to the River</p>
          <h2 className="mt-2 font-serif text-3xl text-foreground safe-title">Power bows to liberation</h2>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground safe-copy">
            If the Siddhi Catalogue increases humility, discernment, and non-attachment, it is serving the path. If it increases restlessness, superiority, prediction, or display, return immediately to Yama, Niyama, Daily Sadhana, Guru Discernment, and the Do-Not-Do Safety Temple.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/adhikara-readiness" className="rounded-full border border-primary/30 bg-primary/10 px-5 py-2.5 text-xs uppercase tracking-widest text-primary transition hover:bg-primary/15 safe-tap-target">Readiness System</Link>
            <Link href="/daily-sadhana" className="rounded-full border border-white/10 bg-white/[0.03] px-5 py-2.5 text-xs uppercase tracking-widest text-muted-foreground transition hover:text-foreground safe-tap-target">Daily Sadhana</Link>
            <Link href="/stage/18" className="rounded-full border border-white/10 bg-white/[0.03] px-5 py-2.5 text-xs uppercase tracking-widest text-muted-foreground transition hover:text-foreground safe-tap-target">Sahaja Karma Yoga</Link>
          </div>
        </section>
      </main>
    </article>
  );
}
