import { useMemo, useState } from "react";
import { Link } from "wouter";
import { ROUTES } from "@/lib/routes";
import { ArrowRight, Layers3, Network, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { MetadataBadge } from "@/components/metadata-badge";
import { RELATIONSHIP_GRAPH_NODES, GRAPH_GROUP_ORDER, getRelationshipNode } from "@/data/relationship-graph";
import { TIER_STYLES } from "@/data/metadata-registry";

const GROUP_LABELS = {
  spine: "Core Spine",
  amplifier: "Power Amplifier",
  intensifier: "Advanced Intensifier",
  support: "Support System",
} as const;

function groupTone(group: keyof typeof GROUP_LABELS) {
  switch (group) {
    case "spine":
      return "border-primary/30 bg-primary/10 text-primary";
    case "amplifier":
      return "border-sky-400/30 bg-sky-400/10 text-sky-200";
    case "intensifier":
      return "border-amber-400/30 bg-amber-400/10 text-amber-100";
    case "support":
      return "border-white/10 bg-white/[0.04] text-muted-foreground";
  }
}

function NodeCard({ id, selected, onSelect }: { id: string; selected: boolean; onSelect: (id: string) => void }) {
  const node = getRelationshipNode(id);
  if (!node) return null;

  return (
    <button
      type="button"
      onClick={() => onSelect(node.id)}
      className={`group w-full rounded-[1.35rem] border p-4 text-left transition-all duration-300 ${selected ? "border-primary/45 bg-primary/10 shadow-lg shadow-primary/5" : "border-white/10 bg-black/20 hover:border-primary/25 hover:bg-black/30"}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span className={`rounded-full border px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] ${groupTone(node.group)}`}>
              {GROUP_LABELS[node.group]}
            </span>
            <span className={`rounded-full border px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] ${TIER_STYLES[node.tier]}`}>
              {node.tier}
            </span>
          </div>
          <h3 className="font-serif text-lg text-foreground">{node.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{node.summary}</p>
        </div>
        <ArrowRight className={`mt-1 h-4 w-4 shrink-0 transition-transform ${selected ? "text-primary translate-x-0.5" : "text-primary/55 group-hover:translate-x-0.5"}`} />
      </div>
    </button>
  );
}

export default function RelationshipGraph() {
  const initial = RELATIONSHIP_GRAPH_NODES.find((node) => node.group === "spine")?.id ?? RELATIONSHIP_GRAPH_NODES[0]?.id ?? "";
  const [selectedId, setSelectedId] = useState(initial);

  const selected = useMemo(() => getRelationshipNode(selectedId) ?? RELATIONSHIP_GRAPH_NODES[0], [selectedId]);
  const selectedConnections = selected ? selected.connections.map((id) => getRelationshipNode(id)).filter(Boolean) : [];

  const groupedNodes = useMemo(() => {
    return GRAPH_GROUP_ORDER.map((group) => ({
      group,
      label: GROUP_LABELS[group],
      nodes: RELATIONSHIP_GRAPH_NODES.filter((node) => node.group === group),
    }));
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden pt-20 pb-24 sm:pt-24 sm:pb-32">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-4xl text-center"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-[11px] uppercase tracking-[0.24em] text-primary/80">
            <Network className="h-3.5 w-3.5" />
            Relationship Graph
          </div>
          <h1 className="text-4xl font-serif leading-tight text-foreground sm:text-5xl md:text-6xl">
            One river, many load-bearing connections.
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            This page shows how the system hangs together: the core spine, the force-multipliers, the advanced intensifiers, and the support ecosystem that keeps the whole path coherent.
          </p>
        </motion.div>

        <section className="mt-12 grid gap-5 xl:grid-cols-[1.05fr_1.35fr]">
          <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-5 sm:p-6 temple-glass">
            <div className="mb-4 flex items-center gap-2 text-primary/70">
              <Layers3 className="h-4 w-4" />
              <h2 className="text-lg font-serif text-foreground">Graph index</h2>
            </div>
            <div className="space-y-4">
              {groupedNodes.map((group) => (
                <div key={group.group} className="rounded-[1.35rem] border border-white/8 bg-black/20 p-4">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <p className="text-[11px] uppercase tracking-[0.22em] text-primary/60">{group.label}</p>
                    <span className={`rounded-full border px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] ${groupTone(group.group)}`}>
                      {group.nodes.length}
                    </span>
                  </div>
                  <div className="space-y-3">
                    {group.nodes.map((node) => (
                      <NodeCard key={node.id} id={node.id} selected={selected?.id === node.id} onSelect={setSelectedId} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-5">
            <section className="rounded-[1.75rem] border border-white/10 bg-card/25 p-5 sm:p-6">
              <div className="mb-4 flex items-center gap-2 text-primary/70">
                <Sparkles className="h-4 w-4" />
                <h2 className="text-lg font-serif text-foreground">Selected node</h2>
              </div>
              {selected ? (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`rounded-full border px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] ${TIER_STYLES[selected.tier]}`}>
                      {selected.tier}
                    </span>
                    <MetadataBadge tier={selected.tier}>{selected.tier}</MetadataBadge>
                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                      {GROUP_LABELS[selected.group]}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl text-foreground">{selected.title}</h3>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">{selected.summary}</p>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl border border-white/8 bg-black/20 p-4">
                      <p className="text-[11px] uppercase tracking-[0.22em] text-primary/60">Kosha</p>
                      <p className="mt-2 text-sm text-foreground">{selected.kosha}</p>
                    </div>
                    <div className="rounded-2xl border border-white/8 bg-black/20 p-4">
                      <p className="text-[11px] uppercase tracking-[0.22em] text-primary/60">Element</p>
                      <p className="mt-2 text-sm text-foreground">{selected.element}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <Link href={selected.route} className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-2 text-xs uppercase tracking-[0.22em] text-primary transition hover:border-primary/40 hover:bg-primary/15">
                      Open chamber
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link href={ROUTES.glossary} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs uppercase tracking-[0.22em] text-muted-foreground transition hover:border-white/20 hover:text-foreground">
                      Back to Glossary
                    </Link>
                  </div>
                </div>
              ) : null}
            </section>

            <section className="rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-5 sm:p-6 temple-glass">
              <div className="mb-4 flex items-center gap-2 text-primary/70">
                <ArrowRight className="h-4 w-4" />
                <h2 className="text-lg font-serif text-foreground">Connected nodes</h2>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {selectedConnections.map((node) => node ? (
                  <Link
                    key={node.id}
                    href={node.route}
                    className="rounded-[1.35rem] border border-white/8 bg-black/20 p-4 transition hover:border-primary/25 hover:bg-black/30"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className={`text-[10px] uppercase tracking-[0.2em] ${TIER_STYLES[node.tier]}`}>{node.tier}</p>
                        <h3 className="mt-2 font-serif text-lg text-foreground">{node.title}</h3>
                        <p className="mt-1 text-sm text-muted-foreground">{node.summary}</p>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-primary/60" />
                    </div>
                  </Link>
                ) : null)}
              </div>
            </section>
          </div>
        </section>
      </div>
    </div>
  );
}
