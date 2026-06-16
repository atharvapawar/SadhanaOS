import { Link } from "wouter";
import { ROUTES } from "@/lib/routes";
import { motion } from "framer-motion";
import { ArrowRight, Compass, Layers3, Sparkles } from "lucide-react";
import { PRACTICE_RIVER_LAYERS, PRACTICE_RIVER_PRINCIPLES } from "@/data/practice-river";
import { MetadataBadge } from "@/components/metadata-badge";
import { TIER_STYLES } from "@/data/metadata-registry";

function tierClass(tier: keyof typeof TIER_STYLES) {
  return `inline-flex items-center rounded-full border px-3 py-1 text-[10px] uppercase tracking-[0.22em] ${TIER_STYLES[tier]}`;
}

export default function RiverView() {
  return (
    <div className="min-h-screen overflow-x-hidden pt-20 pb-24 sm:pt-24 sm:pb-32">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 min-w-0">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mx-auto mb-12 max-w-4xl text-center sm:mb-16"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-[11px] uppercase tracking-[0.24em] text-primary/80">
            <Sparkles className="h-3.5 w-3.5" />
            River View
          </div>
          <h1 className="text-4xl font-serif leading-tight text-foreground sm:text-5xl md:text-6xl">
            One river, two horizons.
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            The same practice can be read as a daily current you can actually do and as a lifetime maturation that slowly turns repetition into realization.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link href="/command-temple" className="rounded-full border border-primary/40 bg-primary/10 px-5 py-2.5 text-xs uppercase tracking-widest text-primary transition hover:bg-primary/15 safe-tap-target">
              Back to Command Temple
            </Link>
            <Link href="/evolution-engine" className="rounded-full border border-white/10 bg-white/[0.025] px-5 py-2.5 text-xs uppercase tracking-widest text-muted-foreground transition hover:border-primary/20 hover:text-foreground safe-tap-target">
              Lifetime River
            </Link>
          </div>
        </motion.div>

        <section className="mb-14 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {PRACTICE_RIVER_PRINCIPLES.map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: index * 0.05 }}
              className="rounded-[1.75rem] border border-white/10 bg-card/25 p-5 sm:p-6"
            >
              <div className="mb-4 flex h-8 w-8 items-center justify-center rounded-full border border-primary/25 bg-primary/10 text-xs font-semibold text-primary">
                {index + 1}
              </div>
              <h2 className="mb-3 font-serif text-lg text-foreground">{item.title}</h2>
              <p className="text-sm leading-relaxed text-muted-foreground">{item.body}</p>
            </motion.article>
          ))}
        </section>

        <section className="grid gap-5 xl:grid-cols-[1.05fr_0.95fr] min-w-0">
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-5 sm:p-6 temple-glass min-w-0">
            <div className="mb-5 flex items-center gap-2 text-primary/70">
              <Compass className="h-4 w-4" />
              <h2 className="text-2xl font-serif text-foreground">The core current</h2>
            </div>
            <div className="space-y-4">
              {PRACTICE_RIVER_LAYERS.map((layer, index) => (
                <div key={layer.title} className="rounded-[1.5rem] border border-white/10 bg-black/20 p-4 sm:p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className={tierClass(layer.tier)}>{layer.tier}</div>
                      <h3 className="mt-3 font-serif text-2xl text-foreground">{layer.title}</h3>
                    </div>
                    <div className="flex items-center gap-2 rounded-full border border-white/8 bg-white/[0.03] px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{layer.summary}</p>

                  <div className="mt-5 grid gap-3 md:grid-cols-2">
                    <InfoBlock label="Daily current" value={layer.dailyCurrent} />
                    <InfoBlock label="Lifetime maturation" value={layer.lifetimeMaturation} />
                    <InfoBlock label="Kosha movement" value={layer.kosha} />
                    <InfoBlock label="Element movement" value={layer.element} />
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {layer.links.map((link) => (
                      <MetadataBadge key={link} tier={layer.tier}>{link}</MetadataBadge>
                    ))}
                  </div>

                  <div className="mt-5 rounded-2xl border border-white/8 bg-black/10 p-4 text-sm leading-relaxed text-foreground/72">
                    {layer.boundary}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-5 min-w-0">
            <section className="rounded-[2rem] border border-white/10 bg-card/25 p-5 sm:p-6 min-w-0">
              <div className="mb-4 flex items-center gap-2 text-primary/70">
                <Layers3 className="h-4 w-4" />
                <h2 className="text-2xl font-serif text-foreground">How the river should be read</h2>
              </div>
              <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">
                <p>The daily current is the smallest repeatable act that still changes the inner instrument.</p>
                <p>The lifetime horizon is the slow maturation by which the same act becomes steadiness, clarity, and integration.</p>
                <p>Core spine items carry the transformation. Power amplifiers sharpen it. Advanced intensifiers deepen it when the container is ready.</p>
              </div>
            </section>

            <section className="rounded-[2rem] border border-white/10 bg-card/25 p-5 sm:p-6 min-w-0">
              <div className="mb-4 text-[11px] uppercase tracking-[0.24em] text-primary/60">Quick exits</div>
              <div className="grid gap-3">
                {[
                  { href: ROUTES.roadmap, label: "See the 18-stage roadmap" },
                  { href: ROUTES.innerLadder, label: "Open the inner ladder" },
                  { href: ROUTES.glossary, label: "Open the glossary" },
                  { href: ROUTES.evolutionEngine, label: "Study long-term evolution" },
                ].map((item) => (
                  <Link key={item.href} href={item.href} className="rounded-2xl border border-white/8 bg-black/20 p-4 text-sm text-foreground transition hover:border-primary/25">
                    {item.label}
                  </Link>
                ))}
              </div>
            </section>
          </div>
        </section>
      </div>
    </div>
  );
}

function InfoBlock({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-4">
      <div className="text-[10px] uppercase tracking-[0.24em] text-primary/60">{label}</div>
      <p className="mt-2 text-sm leading-relaxed text-foreground/80">{value}</p>
    </div>
  );
}
