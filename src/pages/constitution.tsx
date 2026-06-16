import { Link } from "wouter";
import { motion } from "framer-motion";
import { BookOpen, Flame, Leaf, SunMedium, MoonStar, ArrowRight } from "lucide-react";
import { CONSTITUTION_PROFILES, RHYTHM_BLOCKS, PRACTICE_TUNING } from "@/data/constitution";

const tones = {
  Vata: "border-sky-400/20 bg-sky-400/8 text-sky-100",
  Pitta: "border-orange-400/20 bg-orange-400/8 text-orange-100",
  Kapha: "border-emerald-400/20 bg-emerald-400/8 text-emerald-100",
  "Mixed / Seasonal": "border-violet-400/20 bg-violet-400/8 text-violet-100",
} as const;

const iconMap = {
  Vata: Leaf,
  Pitta: Flame,
  Kapha: SunMedium,
  "Mixed / Seasonal": MoonStar,
} as const;

function SectionHeading({ eyebrow, title, body }: { eyebrow: string; title: string; body: string }) {
  return (
    <div className="max-w-3xl">
      <p className="mb-3 text-[11px] uppercase tracking-[0.28em] text-primary/60 safe-copy">{eyebrow}</p>
      <h2 className="font-serif text-3xl text-foreground sm:text-4xl safe-title">{title}</h2>
      <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base safe-copy">{body}</p>
    </div>
  );
}

function Chip({ children }: { children: string }) {
  return (
    <span className="inline-flex rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-muted-foreground safe-copy">
      {children}
    </span>
  );
}

export default function Constitution() {
  return (
    <div className="min-h-screen overflow-x-hidden pt-20 pb-24 sm:pt-24 sm:pb-32">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 min-w-0">
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-14 sm:mb-18 rounded-[2rem] border border-primary/15 bg-gradient-to-br from-primary/[0.08] via-card/30 to-background p-6 sm:p-8 md:p-12 temple-glass safe-card"
        >
          <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-primary/70 safe-copy">
            <BookOpen className="h-3.5 w-3.5" />
            Constitution & Rhythm
          </div>
          <h1 className="mt-5 max-w-4xl font-serif text-4xl leading-[1.06] text-foreground sm:text-5xl md:text-6xl safe-title">
            The same practice can heal one vessel and overload another.
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg safe-copy">
            This chamber treats prakriti, agni, ojas, rhythm, and readiness as practical tuning variables. The aim is not to label the seeker; it is to choose the correct dose so the river actually moves.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/diagnostic-engine" className="rounded-full border border-primary/40 bg-primary/10 px-5 py-2.5 text-xs uppercase tracking-widest text-primary transition hover:bg-primary/15 safe-tap-target">
              Open Diagnostic Engine
            </Link>
            <Link href="/adhikara-readiness" className="rounded-full border border-white/10 bg-white/[0.03] px-5 py-2.5 text-xs uppercase tracking-widest text-muted-foreground transition hover:border-primary/20 hover:text-foreground safe-tap-target">
              Readiness Gates
            </Link>
            <Link href="/command-temple" className="rounded-full border border-white/10 bg-white/[0.03] px-5 py-2.5 text-xs uppercase tracking-widest text-muted-foreground transition hover:border-primary/20 hover:text-foreground safe-tap-target">
              Command Temple
            </Link>
          </div>
        </motion.section>

        <section className="mb-14 sm:mb-18">
          <SectionHeading
            eyebrow="Constitution Profiles"
            title="Vata, Pitta, Kapha, and changing states"
            body="The tradition’s constitutional language is a tuning lens. It tells you what to strengthen, what to soften, and what kind of practice becomes the strongest next move."
          />
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4 min-w-0">
            {CONSTITUTION_PROFILES.map((profile, index) => {
              const Icon = iconMap[profile.name as keyof typeof iconMap];
              return (
                <motion.article
                  key={profile.name}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="rounded-[1.75rem] border border-white/8 bg-white/[0.03] p-5 sm:p-6 safe-card"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <div className="mb-3 flex items-center gap-2">
                        <Icon className="h-4 w-4 text-primary/70" />
                        <span className={`rounded-full border px-3 py-1 text-[10px] uppercase tracking-[0.18em] ${tones[profile.name as keyof typeof tones]}`}>
                          {profile.name}
                        </span>
                      </div>
                      <p className="text-sm leading-relaxed text-muted-foreground safe-copy">{profile.bias}</p>
                    </div>
                  </div>

                  <div className="mt-5 space-y-4">
                    <Block title="Supports" items={profile.supports} />
                    <Block title="Intensifies well with" items={profile.intensifies} tone="good" />
                    <Block title="Soften for now" items={profile.soften} tone="warn" />
                  </div>

                  <div className="mt-5 rounded-2xl border border-primary/12 bg-primary/[0.04] p-4">
                    <div className="text-[10px] uppercase tracking-[0.22em] text-primary/55 safe-copy">Practice bias</div>
                    <p className="mt-2 text-sm leading-relaxed text-foreground/80 safe-copy">{profile.practiceBias}</p>
                    <p className="mt-3 text-xs leading-relaxed text-muted-foreground safe-copy">{profile.caution}</p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </section>

        <section className="mb-14 sm:mb-18">
          <SectionHeading
            eyebrow="Rhythm over intensity"
            title="Practice works when the life rhythm can hold it"
            body="A clean daily rhythm often does more than adding another technique. Morning cleans the entry, midday turns action into karma yoga, and evening lets impressions settle."
          />
          <div className="mt-8 grid gap-4 lg:grid-cols-3 min-w-0">
            {RHYTHM_BLOCKS.map((block, index) => (
              <motion.article
                key={block.period}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="rounded-[1.75rem] border border-white/8 bg-card/30 p-5 sm:p-6 safe-card"
              >
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-primary/20 bg-primary/10 text-sm font-semibold text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-serif text-2xl text-foreground safe-title">{block.period}</h3>
                </div>
                <p className="mt-4 text-sm text-muted-foreground safe-copy">{block.aim}</p>
                <div className="mt-5 grid gap-2">
                  {block.supports.map((item) => (
                    <Chip key={item}>{item}</Chip>
                  ))}
                </div>
                <div className="mt-5 rounded-2xl border border-white/8 bg-black/20 p-4 text-sm leading-relaxed text-amber-100/85 safe-copy">
                  {block.caution}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="mb-14 sm:mb-18 rounded-[1.75rem] border border-white/8 bg-black/20 p-5 sm:p-6 md:p-8 safe-card">
          <SectionHeading
            eyebrow="When to reduce intensity"
            title="The constitution is changing if the vessel protests"
            body="The path becomes sharper when you read the body's response correctly. Reduce intensity before you try to add meaning."
          />
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4 min-w-0">
            {PRACTICE_TUNING.map((item) => (
              <div key={item.title} className="rounded-2xl border border-white/8 bg-background/30 p-4 safe-card">
                <h3 className="font-serif text-lg text-foreground safe-title">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground safe-copy">{item.rule}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-5 lg:grid-cols-[1.1fr_.9fr] min-w-0">
          <div className="rounded-[1.75rem] border border-primary/12 bg-primary/[0.04] p-5 sm:p-6 md:p-8 safe-card">
            <SectionHeading
              eyebrow="How Sadhana OS uses this map"
              title="Constitution helps diagnosis become dosage"
              body="Constitution is not a side note. It makes the Diagnostic Engine and Prescription Engine more honest, because the same practice does not fit every vessel at every time."
            />
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/diagnostic-engine" className="inline-flex items-center gap-2 rounded-full border border-primary/35 bg-primary/10 px-4 py-2 text-xs uppercase tracking-widest text-primary transition hover:bg-primary/15 safe-tap-target">
                Diagnostic Engine <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/prescription-engine" className="inline-flex items-center gap-2 rounded-full border border-primary/35 bg-primary/10 px-4 py-2 text-xs uppercase tracking-widest text-primary transition hover:bg-primary/15 safe-tap-target">
                Prescription Engine <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/daily-sadhana" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs uppercase tracking-widest text-muted-foreground transition hover:border-primary/20 hover:text-foreground safe-tap-target">
                Daily Sadhana <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/river-view" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs uppercase tracking-widest text-muted-foreground transition hover:border-primary/20 hover:text-foreground safe-tap-target">
                River View <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="rounded-[1.75rem] border border-white/8 bg-card/30 p-5 sm:p-6 md:p-8 safe-card">
            <SectionHeading
              eyebrow="Practical reminder"
              title="The right practice often looks smaller, steadier, and more repeatable"
              body="More intensity is not automatically more progress. The strongest next step is the one the vessel can hold without losing sleep, digestion, humility, or ordinary function."
            />
            <div className="mt-6 rounded-2xl border border-white/8 bg-background/35 p-4 text-sm leading-relaxed text-foreground/85 safe-copy">
              If the body becomes hot, dry, scattered, over-amped, dull, or unstable, return to the foundation: simpler rhythm, calmer breath, gentler concentration, and more honest daily life.
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function Block({ title, items, tone = "neutral" as "neutral" | "good" | "warn" }) {
  const toneClass =
    tone === "good"
      ? "border-emerald-400/15 bg-emerald-400/8 text-emerald-100"
      : tone === "warn"
        ? "border-amber-400/15 bg-amber-400/8 text-amber-100"
        : "border-white/8 bg-background/30 text-muted-foreground";

  return (
    <div className={`rounded-2xl border p-4 ${toneClass}`}>
      <div className="text-[10px] uppercase tracking-[0.22em] opacity-70 safe-copy">{title}</div>
      <ul className="mt-3 space-y-2">
        {items.map((item) => (
          <li key={item} className="text-sm leading-relaxed safe-copy">• {item}</li>
        ))}
      </ul>
    </div>
  );
}
