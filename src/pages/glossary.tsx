import { Link } from "wouter";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, CircleDot, Compass } from "lucide-react";
import { GLOSSARY_CATEGORIES, GLOSSARY_TERMS } from "@/data/glossary-relationships";
import { glossaryHash } from "@/lib/slug";
import { ROUTES } from "@/lib/routes";

const termsByCategory = Object.fromEntries(
  GLOSSARY_CATEGORIES.map((category) => [
    category,
    GLOSSARY_TERMS.filter((term) => term.category === category),
  ]),
) as Record<(typeof GLOSSARY_CATEGORIES)[number], typeof GLOSSARY_TERMS>;

function stageChips(stages: readonly number[]) {
  return stages.length
    ? stages.map((stage) => `Stage ${String(stage).padStart(2, "0")}`).join(" · ")
    : "Cross-stage";
}

function termSearchText(term: (typeof GLOSSARY_TERMS)[number]) {
  return [
    term.term,
    term.category,
    term.meaning,
    term.beginner,
    term.deeper,
    term.safety,
    ...term.related,
    ...term.notSameAs,
    ...term.stages.map(String),
  ]
    .join(" ")
    .toLowerCase();
}

export default function Glossary() {
  const [search, setSearch] = useState("");
  const normalized = search.trim().toLowerCase();

  const visibleCategories = useMemo(
    () =>
      GLOSSARY_CATEGORIES.map((category) => {
        const terms = GLOSSARY_TERMS.filter((term) => term.category === category).filter((term) =>
          !normalized ? true : termSearchText(term).includes(normalized),
        );
        return { category, terms };
      }).filter((group) => group.terms.length > 0),
    [normalized],
  );

  const totalVisible = visibleCategories.reduce((sum, group) => sum + group.terms.length, 0);

  return (
    <div className="min-h-screen overflow-x-hidden pt-20 pb-24 sm:pt-24 sm:pb-32">
      <div className="container mx-auto min-w-0 max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mx-auto mb-12 max-w-4xl text-center sm:mb-16"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-[11px] uppercase tracking-[0.24em] text-primary/80">
            <BookOpen className="h-3.5 w-3.5" />
            Glossary chamber
          </div>
          <h1 className="text-4xl font-serif leading-tight text-foreground sm:text-5xl md:text-6xl">
            Terms, meanings, relationships, and stage anchors in one place.
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            This chamber keeps the reference layer together without a command search or keyboard shortcut. Use it as a clean glossary, then jump back to the roadmap, stages, or inner science when needed.
          </p>
        </motion.div>

        <section className="mb-10 grid gap-4 md:grid-cols-3">
          <div className="rounded-[1.75rem] border border-white/10 bg-card/25 p-5">
            <div className="flex items-center gap-2 text-primary/70">
              <Compass className="h-4 w-4" />
              <h2 className="font-serif text-2xl text-foreground">How to read it</h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Read the beginner line first, then the deeper line, then the related terms and stage anchors.
            </p>
          </div>
          <div className="rounded-[1.75rem] border border-white/10 bg-card/25 p-5">
            <div className="flex items-center gap-2 text-primary/70">
              <CircleDot className="h-4 w-4" />
              <h2 className="font-serif text-2xl text-foreground">What it is not</h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              It is not a separate search hub or shortcut. It keeps the reference layer close to the glossary itself.
            </p>
          </div>
          <div className="rounded-[1.75rem] border border-white/10 bg-card/25 p-5">
            <div className="flex items-center gap-2 text-primary/70">
              <ArrowRight className="h-4 w-4" />
              <h2 className="font-serif text-2xl text-foreground">Next step</h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Use the stage links to move from concepts to sequence, then use the practice chambers for readiness and dosage.
            </p>
          </div>
        </section>

        <div className="mb-10 rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-5 sm:p-6 temple-glass">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="min-w-0">
              <p className="text-[11px] uppercase tracking-[0.24em] text-primary/60">Filter glossary</p>
              <h2 className="mt-1 text-2xl font-serif text-foreground">Search the reference terms on this page</h2>
            </div>
            <div className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
              {totalVisible} term{totalVisible === 1 ? "" : "s"} visible
            </div>
          </div>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
            <label className="relative flex-1">
              <span className="sr-only">Filter glossary terms</span>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                type="search"
                placeholder="Filter by term, meaning, stage, or related concept"
                className="h-12 w-full rounded-full border border-white/10 bg-black/20 px-4 pr-10 text-sm text-foreground outline-none transition placeholder:text-muted-foreground/50 focus:border-primary/30 focus:ring-2 focus:ring-primary/15"
              />
            </label>
            {search ? (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="h-12 rounded-full border border-white/10 bg-white/[0.03] px-5 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground transition hover:border-primary/25 hover:text-foreground"
              >
                Clear
              </button>
            ) : null}
          </div>
        </div>

        <div className="space-y-10">
          {visibleCategories.map(({ category, terms }) => (
            <section key={category} className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-5 sm:p-6 temple-glass">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.24em] text-primary/60">Category</p>
                  <h2 className="mt-1 text-3xl font-serif text-foreground">{category}</h2>
                </div>
                <span className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                  {terms.length} terms
                </span>
              </div>

              <div className="grid gap-4 lg:grid-cols-2">
                {terms.map((term) => (
                  <article id={glossaryHash(term.term)} key={term.term} className="rounded-[1.5rem] border border-white/8 bg-black/20 p-4 sm:p-5 scroll-mt-28">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="text-[10px] uppercase tracking-[0.22em] text-primary/60">{term.safety}</div>
                        <h3 className="mt-1 font-serif text-2xl text-foreground">{term.term}</h3>
                      </div>
                      <div className="text-right text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                        {stageChips(term.stages)}
                      </div>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{term.meaning}</p>

                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-4">
                        <p className="text-[10px] uppercase tracking-[0.22em] text-primary/60">Beginner</p>
                        <p className="mt-2 text-sm leading-relaxed text-foreground/85">{term.beginner}</p>
                      </div>
                      <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-4">
                        <p className="text-[10px] uppercase tracking-[0.22em] text-primary/60">Deeper</p>
                        <p className="mt-2 text-sm leading-relaxed text-foreground/85">{term.deeper}</p>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {term.related.slice(0, 6).map((related) => (
                        <span
                          key={related}
                          className="rounded-full border border-primary/15 bg-primary/8 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-primary/75"
                        >
                          {related}
                        </span>
                      ))}
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {term.stages.map((stage) => (
                        <Link
                          key={stage}
                          href={ROUTES.stage(stage)}
                          className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-muted-foreground transition hover:border-primary/25 hover:text-foreground"
                        >
                          Stage {String(stage).padStart(2, "0")}
                        </Link>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
