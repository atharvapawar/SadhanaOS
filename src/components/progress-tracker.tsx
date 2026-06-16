import { useState } from "react";
import { Link } from "wouter";
import { ROUTES } from "@/lib/routes";
import { motion, AnimatePresence } from "framer-motion";
import { useStageProgress, StageStatus } from "@/hooks/use-stage-progress";
import { STAGES } from "@/data/stages";

const STATUS_CONFIG: Record<StageStatus, { label: string; color: string; dot: string; ring: string }> = {
  none:        { label: "Not begun",   color: "text-muted-foreground/40", dot: "bg-white/10",        ring: "border-white/10" },
  studying:    { label: "Studying",    color: "text-amber-400/80",         dot: "bg-amber-500/70",    ring: "border-amber-500/50" },
  integrating: { label: "Integrating", color: "text-violet-400/80",        dot: "bg-violet-500/70",   ring: "border-violet-500/50" },
  complete:    { label: "Complete",    color: "text-emerald-400/80",        dot: "bg-emerald-500/70",  ring: "border-emerald-500/50" },
};

const ARCS = [
  { id: "I",   label: "Right Seeing",                  stages: [1, 2],        color: "text-sky-300/70",      dot: "bg-sky-500/60",      bar: "bg-sky-500/50" },
  { id: "II",  label: "Purification & Foundation",     stages: [3, 4, 5, 6],  color: "text-emerald-300/70",  dot: "bg-emerald-500/60",  bar: "bg-emerald-500/50" },
  { id: "III", label: "Body-Prana Stabilization",      stages: [7, 8, 9, 10], color: "text-amber-300/70",    dot: "bg-amber-500/60",    bar: "bg-amber-500/50" },
  { id: "IV",  label: "Interiorization & Meditation",  stages: [11, 12, 13, 14, 15], color: "text-violet-300/70", dot: "bg-violet-500/60", bar: "bg-violet-500/50" },
  { id: "V",   label: "Living Realization",            stages: [16, 17, 18],  color: "text-rose-300/70",     dot: "bg-rose-500/60",     bar: "bg-rose-500/50" },
];

function ArcTriggerDots({ progress }: { progress: Record<number, StageStatus> }) {
  return (
    <div className="flex items-center gap-1.5">
      {ARCS.map((arc) => {
        const done = arc.stages.filter((s) => progress[s] && progress[s] !== "none").length;
        const total = arc.stages.length;
        const pct = done / total;
        return (
          <div key={arc.id} className="flex flex-col items-center gap-1">
            <div className="flex gap-[3px]">
              {arc.stages.map((s) => {
                const status = progress[s] ?? "none";
                return (
                  <div
                    key={s}
                    className={`w-[5px] h-[5px] rounded-full transition-all ${STATUS_CONFIG[status].dot}`}
                    style={{ opacity: status === "none" ? 0.3 : 1 }}
                  />
                );
              })}
            </div>
            <div
              className={`text-[8px] font-mono ${pct > 0 ? arc.color : "text-white/20"}`}
            >
              {arc.id}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function ProgressTracker() {
  const [open, setOpen] = useState(false);
  const { progress, summary, clearAll } = useStageProgress();

  const activePct = Math.round(((summary.studying + summary.integrating + summary.complete) / 18) * 100);

  return (
    <>
      {/* Floating trigger */}
      <button
        onClick={() => setOpen((o) => !o)}
        data-testid="button-progress-tracker"
        className="fixed bottom-8 right-8 z-50 group flex items-center gap-3 px-4 py-3 bg-background/90 backdrop-blur-md border border-primary/25 hover:border-primary/50 transition-all shadow-xl shadow-black/40 rounded-xl"
        aria-label="Open progress tracker"
      >
        <ArcTriggerDots progress={progress} />
        <div className="w-px h-6 bg-white/10" />
        <div className="text-primary/70 font-serif text-sm tracking-wide whitespace-nowrap">
          {activePct > 0 ? (
            <span>{activePct}% <span className="text-primary/40 text-xs">of river</span></span>
          ) : (
            "My Path"
          )}
        </div>
      </button>

      {/* Panel */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />

            <motion.div
              initial={{ opacity: 0, x: 48 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 48 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="fixed right-0 top-0 bottom-0 z-50 w-80 bg-background border-l border-white/8 overflow-y-auto flex flex-col"
              data-testid="panel-progress-tracker"
            >
              {/* Header */}
              <div className="sticky top-0 bg-background/95 backdrop-blur-md border-b border-white/5 px-6 py-5 flex items-center justify-between">
                <div>
                  <h2 className="font-serif text-lg text-foreground">My Sadhana Path</h2>
                  <p className="text-muted-foreground/50 text-xs uppercase tracking-widest mt-0.5">
                    {summary.touched} of 18 stages marked
                  </p>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  className="text-muted-foreground/40 hover:text-muted-foreground transition-colors text-xl leading-none"
                  aria-label="Close progress tracker"
                >
                  ×
                </button>
              </div>

              {/* Summary pills */}
              <div className="px-6 pt-4 pb-2 grid grid-cols-3 gap-2">
                {(["studying", "integrating", "complete"] as StageStatus[]).map((status) => (
                  <div key={status} className="text-center p-2 border border-white/5 bg-card/30 rounded-lg">
                    <div className={`text-lg font-serif ${STATUS_CONFIG[status].color}`}>
                      {summary[status as keyof typeof summary]}
                    </div>
                    <div className="text-[10px] text-muted-foreground/40 uppercase tracking-widest">
                      {STATUS_CONFIG[status].label}
                    </div>
                  </div>
                ))}
              </div>

              {/* River progress bar */}
              <div className="px-6 py-4">
                <div className="h-0.5 bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-primary/50"
                    initial={{ width: 0 }}
                    animate={{ width: `${activePct}%` }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                  />
                </div>
                <div className="text-muted-foreground/30 text-[10px] uppercase tracking-widest mt-1 text-right">
                  {activePct}% of the river
                </div>
              </div>

              {/* Arc-organized stage list */}
              <div className="flex-1 px-4 pb-6 space-y-6">
                {ARCS.map((arc) => {
                  const arcStages = STAGES.filter((s) => arc.stages.includes(s.num));
                  const arcDone = arc.stages.filter((s) => progress[s] && progress[s] !== "none").length;
                  const arcPct = Math.round((arcDone / arc.stages.length) * 100);

                  return (
                    <div key={arc.id}>
                      {/* Arc header */}
                      <div className="flex items-center justify-between mb-2 px-3">
                        <div className="flex items-center gap-2">
                          <div className={`w-1.5 h-1.5 rounded-full ${arc.dot}`} />
                          <span className={`text-[10px] uppercase tracking-[0.2em] ${arc.color}`}>
                            Arc {arc.id}
                          </span>
                        </div>
                        <span className="text-[10px] text-muted-foreground/30 font-mono">{arcPct}%</span>
                      </div>
                      <div className="px-3 mb-2">
                        <p className="text-[11px] text-muted-foreground/50 italic font-serif">{arc.label}</p>
                        <div className="mt-1.5 h-px bg-white/5 rounded-full overflow-hidden">
                          <motion.div
                            className={`h-full ${arc.bar}`}
                            initial={{ width: 0 }}
                            animate={{ width: `${arcPct}%` }}
                            transition={{ duration: 0.6, ease: "easeOut" }}
                          />
                        </div>
                      </div>

                      {/* Stages in this arc */}
                      <div className="space-y-0.5">
                        {arcStages.map((stage) => {
                          const status = progress[stage.num] ?? "none";
                          const cfg = STATUS_CONFIG[status];
                          return (
                            <Link
                              key={stage.num}
                              href={ROUTES.stage(stage.num)}
                              onClick={() => setOpen(false)}
                              data-testid={`tracker-stage-${stage.num}`}
                              className="flex items-center gap-3 px-3 py-2.5 hover:bg-white/3 transition-colors group rounded-sm"
                            >
                              <div className={`shrink-0 w-2 h-2 rounded-full border ${cfg.ring} ${status !== "none" ? cfg.dot : "bg-transparent"}`} />
                              <div className="shrink-0 w-5 text-right text-muted-foreground/25 text-xs font-mono">
                                {stage.num}
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="text-sm text-foreground/70 group-hover:text-foreground/90 transition-colors truncate font-serif">
                                  {stage.title}
                                </div>
                                <div className="text-[10px] text-muted-foreground/30 truncate">
                                  {stage.sanskrit}
                                </div>
                              </div>
                              {status !== "none" && (
                                <div className={`shrink-0 text-[9px] uppercase tracking-wider ${cfg.color}`}>
                                  {cfg.label}
                                </div>
                              )}
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Footer */}
              <div className="sticky bottom-0 bg-background/95 backdrop-blur-md border-t border-white/5 px-6 py-4 flex items-center justify-between">
                <p className="text-muted-foreground/30 text-[10px] italic font-serif leading-tight max-w-[140px]">
                  The river does not track itself.
                </p>
                {summary.touched > 0 && (
                  <button
                    onClick={() => { clearAll(); }}
                    className="text-muted-foreground/30 text-[10px] uppercase tracking-widest hover:text-muted-foreground/60 transition-colors"
                    data-testid="button-clear-progress"
                  >
                    Clear all
                  </button>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
